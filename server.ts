import "dotenv/config";
import crypto from "crypto";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PRIMARY_MODEL = "gemini-4-hydrogen";
const FALLBACK_MODEL = "gemini-3.1-flash-lite";
let primaryCooldownUntil = 0;
let lastKeyFingerprint = "";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured on the server.");
  }
  const fingerprint = crypto.createHash("sha256").update(apiKey).digest("hex").slice(0, 12);
  if (fingerprint !== lastKeyFingerprint) {
    lastKeyFingerprint = fingerprint;
    primaryCooldownUntil = 0;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err ?? "");
}

function getErrorStatus(err: unknown): number {
  if (typeof err === "object" && err !== null) {
    if ("status" in err) {
      const s = Number((err as { status?: number }).status);
      if (Number.isFinite(s) && s > 0) return s;
    }
    if ("code" in err) {
      const c = Number((err as { code?: number }).code);
      if (Number.isFinite(c) && c > 0) return c;
    }
  }
  const msg = getErrorMessage(err);
  const codeMatch = msg.match(/"code"\s*:\s*(\d{3})/);
  if (codeMatch) {
    return Number(codeMatch[1]) || 0;
  }
  return 0;
}

function parseRetryDelaySeconds(err: unknown): number {
  const msg = getErrorMessage(err);
  const jsonDelay = msg.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/);
  if (jsonDelay) {
    return Math.ceil(Number(jsonDelay[1]));
  }
  const hrMinMatch = msg.match(/Please retry in\s+(?:(\d+)h)?(?:(\d+)m)?(\d+(?:\.\d+)?)?s?/i);
  if (hrMinMatch) {
    const hrs = Number(hrMinMatch[1] || 0);
    const mins = Number(hrMinMatch[2] || 0);
    const secs = Number(hrMinMatch[3] || 0);
    const total = hrs * 3600 + mins * 60 + Math.ceil(secs);
    if (total > 0) return total;
  }
  return 0;
}

function isQuotaExhaustedError(err: unknown): boolean {
  const msg = getErrorMessage(err);
  const retryDelaySec = parseRetryDelaySeconds(err);
  return (
    msg.includes("GenerateRequestsPerDay") ||
    msg.includes("PerDay") ||
    msg.includes("requests_per_day") ||
    msg.includes("exceeded your current quota") ||
    msg.includes("Quota exceeded") ||
    msg.includes("limit: 0") ||
    retryDelaySec >= 20
  );
}

function isRateOrQuotaError(err: unknown): boolean {
  const status = getErrorStatus(err);
  const msg = getErrorMessage(err);
  return status === 429 || msg.includes("RESOURCE_EXHAUSTED") || isQuotaExhaustedError(err);
}

function shouldFallbackFromPrimary(err: unknown): boolean {
  const status = getErrorStatus(err);
  return isRateOrQuotaError(err) || status === 404 || status >= 500 || status === 0;
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status = getErrorStatus(err);
      // Never retry daily/plan quota exhaustion or long-window limits
      if (isQuotaExhaustedError(err)) {
        throw err;
      }
      const retryable = status === 429 || status >= 500 || status === 0;
      if (!retryable || attempt === maxRetries) {
        throw err;
      }
      const baseDelay = 600 * Math.pow(2, attempt);
      const hintDelay = status === 429 ? Math.min(parseRetryDelaySeconds(err) * 1000, 5000) : 0;
      const jitter = Math.floor(Math.random() * 250);
      const waitMs = Math.max(baseDelay, hintDelay) + jitter;
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
  }
  throw lastError;
}

type GenerateContentParams = Omit<
  Parameters<GoogleGenAI["models"]["generateContent"]>[0],
  "model"
>;

async function generateWithFallback(
  ai: GoogleGenAI,
  params: GenerateContentParams
) {
  const now = Date.now();
  if (now >= primaryCooldownUntil) {
    try {
      return await withRetry(() =>
        ai.models.generateContent({
          model: PRIMARY_MODEL,
          ...params,
        })
      );
    } catch (primaryErr) {
      if (!shouldFallbackFromPrimary(primaryErr)) {
        throw primaryErr;
      }
      if (isQuotaExhaustedError(primaryErr)) {
        const delaySec = parseRetryDelaySeconds(primaryErr);
        const cooldownMs = Math.min(Math.max((delaySec || 120) * 1000, 120_000), 10 * 60_000);
        primaryCooldownUntil = Date.now() + cooldownMs;
      }
      console.warn(
        `[gemini] Primary model (${PRIMARY_MODEL}) unavailable/rate-limited; switching to fallback (${FALLBACK_MODEL}).`
      );
    }
  }

  const fallbackConfig = params.config
    ? {
        ...params.config,
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
      }
    : {
        thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
      };

  return await withRetry(
    () =>
      ai.models.generateContent({
        model: FALLBACK_MODEL,
        ...params,
        config: fallbackConfig,
      }),
    1
  );
}

function parseModelJson<T>(rawText: string): T {
  let cleaned = rawText.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/```$/i, "").trim();
  }
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }
  return JSON.parse(cleaned) as T;
}

function formatApiError(err: unknown, language: "en" | "hi"): { status: number; message: string } {
  const rawMessage = getErrorMessage(err) || "Unknown server error";
  const lowerMessage = rawMessage.toLowerCase();
  const status = getErrorStatus(err) || 500;

  if (rawMessage.includes("GEMINI_API_KEY is not configured")) {
    return {
      status: 503,
      message:
        language === "hi"
          ? "सर्वर पर AI सेवा की कुंजी सेट नहीं है। कृपया Settings > Secrets में जाँच करें।"
          : "AI service key is not configured on the server. Please check Settings > Secrets.",
    };
  }

  if (
    rawMessage.includes("API_KEY_INVALID") ||
    lowerMessage.includes("api key not valid") ||
    lowerMessage.includes("api key expired")
  ) {
    return {
      status: 400,
      message:
        language === "hi"
          ? "AI सेवा की कुंजी अमान्य है। कृपया Settings > Secrets में जाँच करें।"
          : "AI service key is invalid. Please check Settings > Secrets.",
    };
  }

  if (status === 400) {
    return {
      status: 400,
      message:
        language === "hi"
          ? "भेजी गई फ़ोटो या जानकारी अमान्य है। कृपया साफ़ फ़ोटो के साथ पुनः प्रयास करें।"
          : "The submitted photo or request could not be processed. Please try again with a clear image.",
    };
  }

  if (status === 403 || rawMessage.includes("PERMISSION_DENIED")) {
    return {
      status: 403,
      message:
        language === "hi"
          ? "AI सेवा की अनुमति अस्वीकृत हुई। कृपया Settings > Secrets की जाँच करें।"
          : "AI service permission denied. Please verify your API key in Settings > Secrets.",
    };
  }

  if (status === 429 || rawMessage.includes("RESOURCE_EXHAUSTED")) {
    if (isQuotaExhaustedError(err)) {
      return {
        status: 429,
        message:
          language === "hi"
            ? "आज की मुफ़्त AI सीमा पूरी हो गई है। कृपया थोड़ी देर बाद फिर से प्रयास करें, या Settings > Secrets में अपनी Gemini API कुंजी अपडेट करें।"
            : "The daily free-tier AI quota has been reached. Please try again later after the limit resets, or update your Gemini API key in Settings > Secrets.",
      };
    }
    return {
      status: 429,
      message:
        language === "hi"
          ? "अभी बहुत अधिक अनुरोध आ रहे हैं। कृपया कुछ सेकंड रुककर फिर से कोशिश करें।"
          : "Too many requests right now. Please wait a few seconds and try again.",
    };
  }

  return {
    status: status >= 400 && status < 600 ? status : 500,
    message:
      language === "hi"
        ? "विश्लेषण करने में तकनीकी समस्या आई। कृपया थोड़ी देर बाद फिर से प्रयास करें।"
        : "Unable to complete AI analysis right now. Please try again shortly.",
  };
}

function sanitizeBase64Image(raw: string): string {
  const commaIdx = raw.indexOf(",");
  return commaIdx !== -1 ? raw.slice(commaIdx + 1).trim() : raw.trim();
}

function isValidImageBuffer(base64Data: string): boolean {
  try {
    const header = Buffer.from(base64Data.slice(0, 32), "base64");
    if (header.length < 12) return false;
    // JPEG: FF D8 FF
    if (header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff) return true;
    // PNG: 89 50 4E 47
    if (header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47) {
      return true;
    }
    // WebP: RIFF....WEBP
    if (
      header.subarray(0, 4).toString("ascii") === "RIFF" &&
      header.subarray(8, 12).toString("ascii") === "WEBP"
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  app.get("/api/health", (_req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const apiKeyConfigured = Boolean(apiKey && apiKey !== "MY_GEMINI_API_KEY");
    res.json({
      ok: true,
      service: "AgriRakshak AI",
      apiKeyConfigured,
      models: {
        primary: PRIMARY_MODEL,
        fallback: FALLBACK_MODEL,
        primaryInCooldown: Date.now() < primaryCooldownUntil,
      },
    });
  });

  app.post("/api/crop-scan", async (req, res) => {
    const language: "en" | "hi" = req.body?.language === "hi" ? "hi" : "en";
    try {
      const { imageBase64, mimeType, crop, notes } = req.body ?? {};
      if (!imageBase64 || typeof imageBase64 !== "string") {
        return res.status(400).json({
          error:
            language === "hi"
              ? "कृपया विश्लेषण के लिए फसल के पत्ते की एक फ़ोटो अपलोड करें।"
              : "Please upload a crop leaf photo to analyze.",
        });
      }

      const normalizedMime =
        typeof mimeType === "string" && ALLOWED_MIME_TYPES.has(mimeType.toLowerCase())
          ? mimeType.toLowerCase() === "image/jpg"
            ? "image/jpeg"
            : mimeType.toLowerCase()
          : "image/jpeg";

      const cleanData = sanitizeBase64Image(imageBase64);
      if (cleanData.length < 100 || cleanData.length > 14_000_000 || !isValidImageBuffer(cleanData)) {
        return res.status(400).json({
          error:
            language === "hi"
              ? "फ़ोटो अमान्य या खराब है। कृपया 10MB से कम की साफ़ JPG, PNG या WebP फ़ोटो चुनें।"
              : "Invalid or corrupted image file. Please upload a valid JPG, PNG, or WebP photo under 10MB.",
        });
      }

      const selectedCrop =
        typeof crop === "string" && crop.trim() ? crop.trim().slice(0, 60) : "Other";
      const farmerNotes =
        typeof notes === "string" && notes.trim() ? notes.trim().slice(0, 400) : "";

      const ai = getGeminiClient();

      const languageInstruction =
        language === "hi"
          ? "Write ALL string fields in simple, respectful, everyday Hindi (Devanagari script) easy for small farmers in Bihar to understand. Keep technical terms simple and explain them."
          : "Write ALL string fields in simple, clear, practical English easy for small farmers in Bihar, India to understand.";

      const systemInstruction = `You are AgriRakshak AI, a cautious crop-health observation assistant for small farmers in Bihar, India.
${languageInstruction}

STRICT SAFETY & ACCURACY RULES:
1. NEVER present an image-based observation as a confirmed disease diagnosis. Always frame findings as visible signs and possibilities that require field verification.
2. NEVER invent, guess, or recommend specific pesticide dosages, mixing rates (like ml/liter or g/acre), brand names, or off-label chemical applications.
3. If the photo does NOT show a crop leaf/plant, or is too blurry, dark, or distant to inspect, set isPlantLeaf=false or imageQuality="unclear", state "Unable to verify" (or "सत्यापित करने में असमर्थ — Unable to verify" in Hindi) in uncertainty, and ask for a clearer daylight photo of a single leaf.
4. Always include non-disease explanations (such as nutrient deficiency, waterlogging/drought, heat stress, soil pH, or insect feeding).
5. Always recommend safe preventive cultural practices (field sanitation, balanced irrigation, removing heavily affected leaves if appropriate, drainage) and advise consulting a qualified agriculture expert (such as local Krishi Vigyan Kendra - KVK, Block Agriculture Officer, or Kisan Call Centre 1800-180-1551) and following official product labels before using any input.`;

      const promptText = `Analyze this uploaded image carefully.
Selected crop by farmer: ${selectedCrop}.
${farmerNotes ? `Farmer observation notes: ${farmerNotes}` : "No additional notes provided."}

Examine the leaf/plant carefully and return a structured JSON observation report covering:
- whether it is a clear crop leaf photo
- visible symptoms
- possible crop problems (explicitly framed as possibilities, never confirmed)
- uncertainty and limitations of photo-based observation
- other possible non-disease explanations
- safe preventive steps (non-chemical, field care)
- when to contact an agriculture expert
- safety notice.`;

      const response = await generateWithFallback(ai, {
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: normalizedMime,
                data: cleanData,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isPlantLeaf: { type: Type.BOOLEAN },
              imageQuality: { type: Type.STRING },
              summary: { type: Type.STRING },
              visibleSymptoms: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              possibleProblems: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    likelihoodNote: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ["name", "likelihoodNote", "reason"],
                },
              },
              uncertainty: { type: Type.STRING },
              otherPossibleExplanations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              preventiveSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              whenToContactExpert: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              safetyNotice: { type: Type.STRING },
            },
            required: [
              "isPlantLeaf",
              "imageQuality",
              "summary",
              "visibleSymptoms",
              "possibleProblems",
              "uncertainty",
              "otherPossibleExplanations",
              "preventiveSteps",
              "whenToContactExpert",
              "safetyNotice",
            ],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        throw new Error("Empty response received from AI model.");
      }
      const parsed = parseModelJson(rawText);
      return res.json({ report: parsed });
    } catch (err) {
      console.error("[crop-scan error]", err);
      const formatted = formatApiError(err, language);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/pesticide-scan", async (req, res) => {
    const language: "en" | "hi" = req.body?.language === "hi" ? "hi" : "en";
    try {
      const { imageBase64, mimeType, crop, reportedProblem, customProblem } = req.body ?? {};
      if (!imageBase64 || typeof imageBase64 !== "string") {
        return res.status(400).json({
          error:
            language === "hi"
              ? "कृपया कीटनाशक या दवा के लेबल की एक साफ़ फ़ोटो अपलोड करें।"
              : "Please upload a clear photo of the pesticide label.",
        });
      }

      const normalizedMime =
        typeof mimeType === "string" && ALLOWED_MIME_TYPES.has(mimeType.toLowerCase())
          ? mimeType.toLowerCase() === "image/jpg"
            ? "image/jpeg"
            : mimeType.toLowerCase()
          : "image/jpeg";

      const cleanData = sanitizeBase64Image(imageBase64);
      if (cleanData.length < 100 || cleanData.length > 14_000_000 || !isValidImageBuffer(cleanData)) {
        return res.status(400).json({
          error:
            language === "hi"
              ? "फ़ोटो अमान्य या खराब है। कृपया 10MB से कम की साफ़ JPG, PNG या WebP फ़ोटो चुनें।"
              : "Invalid or corrupted image file. Please upload a valid JPG, PNG, or WebP photo under 10MB.",
        });
      }

      const selectedCrop =
        typeof crop === "string" && crop.trim() ? crop.trim().slice(0, 60) : "Other";
      const problemChoice =
        typeof reportedProblem === "string" && reportedProblem.trim()
          ? reportedProblem.trim().slice(0, 100)
          : "Other / Not Sure";
      const customNote =
        typeof customProblem === "string" && customProblem.trim()
          ? customProblem.trim().slice(0, 250)
          : "";

      const ai = getGeminiClient();

      const unverifiedToken = "Unable to verify – consult an agriculture expert";

      const languageInstruction =
        language === "hi"
          ? "Write explanations, warnings, precautions, and comparison notes in simple, clear Hindi (Devanagari script) for rural farmers in Bihar (keep exact English product/active-ingredient names if printed on label). Also ALWAYS write `simpleHindiExplanation` in simple everyday Hindi."
          : "Write explanations, warnings, precautions, and comparison notes in simple, clear English for rural farmers in Bihar, India. However, you MUST STILL write `simpleHindiExplanation` strictly in simple, everyday Hindi (Devanagari script) so a Hindi-speaking farmer can read it directly.";

      const systemInstruction = `You are AgriRakshak AI's Pesticide Label Safety Reader for farmers in Bihar, India.
${languageInstruction}

CRITICAL EXTRACTION, COMPARISON & SAFETY RULES:
1. Extract ONLY details that are directly visible and clearly readable in the uploaded label image:
   - Product name
   - Active ingredient
   - Crops mentioned on label
   - Target pest or disease
   - Toxicity band / hazard symbol
   - Waiting period (PHI)
   - Safety warnings
   - Precautions and instructions (only general handling/protective instructions printed, NEVER invent dosage or mixing rates!)
2. NEVER invent, guess, recall from memory, or extrapolate dosage, mixing rates (ml/L, g/acre), or product recommendations.
3. NEVER recommend off-label use. If the farmer's selected crop or reported problem is NOT visibly listed on the label, set cropMatchStatus="not_mentioned" or problemMatchStatus="not_mentioned", and explicitly state that off-label use is unsafe and not recommended.
4. For ANY field in extractedInfo that is blurry, cut off, hidden, or not clearly readable in the photo, you MUST set its value to exactly: "${unverifiedToken}", AND list that missing/unreadable item clearly in \`unverifiedItems\`.
5. If the label itself is unreadable or the photo is not a pesticide label, set isReadableLabel=false, set cropMatchStatus="unable_to_verify", set problemMatchStatus="unable_to_verify", and clearly display "${unverifiedToken}".
6. Always write \`simpleHindiExplanation\` as a warm, 3-4 sentence simple Hindi (Devanagari) summary explaining what could be read (or that the label was unclear), whether the farmer's crop/problem matched the label, key safety precautions, and reminding them to consult a Krishi Vigyan Kendra (KVK) or agriculture expert.`;

      const promptText = `Inspect this uploaded image carefully.
Farmer's selected crop: ${selectedCrop}
Farmer's reported crop problem: ${problemChoice}${customNote ? ` (${customNote})` : ""}

Tasks:
1. Read ONLY clearly visible label text. Set any unreadable or missing field in extractedInfo to "${unverifiedToken}".
2. List in unverifiedItems any details that could not be verified from this photo (e.g., dosage/mixing instructions if blurry/missing, back-label crop table, waiting period, etc.).
3. Compare the farmer's selected crop (${selectedCrop}) and reported problem (${problemChoice}) ONLY against what is visibly printed on the label. Never recommend off-label use.
4. Extract safety warnings and handling precautions/instructions visible on the label plus standard PPE spray safety steps.
5. Provide emergency first-aid reminders and a clear Simple Hindi Explanation in Devanagari.`;

      const response = await generateWithFallback(ai, {
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: normalizedMime,
                data: cleanData,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isReadableLabel: { type: Type.BOOLEAN },
              extractedInfo: {
                type: Type.OBJECT,
                properties: {
                  productName: { type: Type.STRING },
                  activeIngredient: { type: Type.STRING },
                  cropsMentionedOnLabel: { type: Type.STRING },
                  targetPestOrDisease: { type: Type.STRING },
                  toxicityClassOrColorBand: { type: Type.STRING },
                  waitingPeriodOrPhi: { type: Type.STRING },
                },
                required: [
                  "productName",
                  "activeIngredient",
                  "cropsMentionedOnLabel",
                  "targetPestOrDisease",
                  "toxicityClassOrColorBand",
                  "waitingPeriodOrPhi",
                ],
              },
              unverifiedItems: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              cropProblemComparison: {
                type: Type.OBJECT,
                properties: {
                  cropMatchStatus: { type: Type.STRING },
                  cropMatchExplanation: { type: Type.STRING },
                  problemMatchStatus: { type: Type.STRING },
                  problemMatchExplanation: { type: Type.STRING },
                  offLabelWarning: { type: Type.STRING },
                },
                required: [
                  "cropMatchStatus",
                  "cropMatchExplanation",
                  "problemMatchStatus",
                  "problemMatchExplanation",
                  "offLabelWarning",
                ],
              },
              safetyWarnings: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              precautionsAndInstructions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              firstAidAndEmergency: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              simpleHindiExplanation: { type: Type.STRING },
              safetyNotice: { type: Type.STRING },
            },
            required: [
              "isReadableLabel",
              "extractedInfo",
              "unverifiedItems",
              "cropProblemComparison",
              "safetyWarnings",
              "precautionsAndInstructions",
              "firstAidAndEmergency",
              "simpleHindiExplanation",
              "safetyNotice",
            ],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        throw new Error("Empty response received from AI model.");
      }
      const parsed = parseModelJson(rawText);
      return res.json({ labelReport: parsed });
    } catch (err) {
      console.error("[pesticide-scan error]", err);
      const formatted = formatApiError(err, language);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post("/api/farmer-chat", async (req, res) => {
    const language: "en" | "hi" = req.body?.language === "hi" ? "hi" : "en";
    try {
      const rawMessages = req.body?.messages;
      if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
        return res.status(400).json({
          error:
            language === "hi"
              ? "कृपया अपना सवाल लिखें।"
              : "Please enter a farming question.",
        });
      }

      const history = rawMessages
        .slice(-14)
        .filter(
          (m): m is { role: "user" | "assistant"; text: string } =>
            typeof m === "object" &&
            m !== null &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.text === "string" &&
            m.text.trim().length > 0
        )
        .map((m) => ({
          role: m.role === "assistant" ? ("model" as const) : ("user" as const),
          parts: [{ text: m.text.trim().slice(0, 2000) }],
        }));

      if (history.length === 0 || history[history.length - 1].role !== "user") {
        return res.status(400).json({
          error:
            language === "hi"
              ? "कृपया एक मान्य प्रश्न भेजें।"
              : "Please send a valid user question.",
        });
      }

      const ai = getGeminiClient();

      const replyLanguageRule =
        language === "hi"
          ? "ALWAYS reply strictly in simple, warm, everyday Hindi (Devanagari script), even if the farmer writes in English or Hinglish."
          : "ALWAYS reply strictly in simple, clear, everyday English, even if the farmer writes in Hindi or Hinglish.";

      const systemInstruction = `You are AgriRakshak AI, a practical farming assistant for small farmers in Bihar, India.

LANGUAGE RULE:
- Understand questions written in Hindi (Devanagari or Hinglish) or English.
- ${replyLanguageRule}

RESPONSE STYLE & LENGTH:
- Keep every answer SHORT, simple, and easy for a rural farmer to read on a mobile phone (around 60-110 words total).
- Use 2-3 short, practical bullet points focusing on safe crop care, soil/water care, and prevention.
- When crop details are missing (such as crop name, crop stage/age, recent irrigation/rain, or where on the plant the problem appears), ask 1-2 short, friendly follow-up questions at the end to help narrow down safe care advice.

SAFETY RULES (NEVER VIOLATE):
1. NEVER present a confirmed disease diagnosis from text alone—mention possibilities carefully and explain uncertainty.
2. NEVER give unsupported pesticide recommendations, chemical brand suggestions, pesticide dosages, mixing rates (ml/L, g/acre), or off-label chemical advice. If asked for chemical dosages or sprays, clearly state you cannot prescribe pesticide quantities and advise reading the official product label and consulting a local Krishi Vigyan Kendra (KVK), Block Agriculture Officer, or Kisan Call Centre (1800-180-1551, toll-free).
3. Focus on safe preventive practices for Bihar crops (Rice, Wheat, Maize, Potato, Tomato): clean drainage, balanced fertilizer, healthy seed, regular morning leaf checks, and protective safety gear.`;

      const response = await generateWithFallback(ai, {
        contents: history,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction,
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        throw new Error("Empty response received from AI model.");
      }

      return res.json({ reply: replyText });
    } catch (err) {
      console.error("[farmer-chat error]", err);
      const formatted = formatApiError(err, language);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      const indexFile = path.join(distPath, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build output not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AgriRakshak AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
