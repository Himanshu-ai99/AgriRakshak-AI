import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  Bug,
  Camera,
  CheckCircle2,
  FileText,
  HelpCircle,
  ImagePlus,
  Languages,
  Loader2,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sprout,
  Trash2,
  UploadCloud,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import type {
  CropProblemType,
  CropType,
  Language,
  MatchStatus,
  PesticideLabelReport,
} from "../types";
import type { UIStrings } from "../data/translations";
import { processImageFile, type ProcessedImage } from "../utils/imageUtils";
import { LabelScanIllustration, ReportEmptyIllustration } from "./Illustrations";

interface PesticideScannerProps {
  language: Language;
  t: UIStrings;
  onBack: () => void;
}

const CROP_OPTIONS: CropType[] = ["Rice", "Wheat", "Maize", "Potato", "Tomato", "Other"];

const PROBLEM_OPTIONS: CropProblemType[] = [
  "Leaf Spots / Blight",
  "Yellowing Leaves",
  "Stem / Fruit Borer",
  "Sucking Pests (Aphids / Whitefly)",
  "Powdery / Rust Patches",
  "Root / Wilt Problem",
  "Other / Not Sure",
];

function isUnverifiedValue(value: string): boolean {
  const lower = value.toLowerCase();
  return lower.includes("unable to verify") || value.includes("सत्यापित करने में असमर्थ");
}

function MatchBadge({ status, label }: { status: MatchStatus; label: string }) {
  if (status === "matched") {
    return (
      <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#15803D]">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </div>
    );
  }
  if (status === "not_mentioned") {
    return (
      <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B91C1C]">
        <XCircle className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </div>
    );
  }
  return (
    <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#9A5B13]">
      <HelpCircle className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </div>
  );
}

export function PesticideScanner({ language, t, onBack }: PesticideScannerProps) {
  const [selectedCrop, setSelectedCrop] = useState<CropType>("Rice");
  const [selectedProblem, setSelectedProblem] = useState<CropProblemType>("Leaf Spots / Blight");
  const [customProblem, setCustomProblem] = useState("");
  const [image, setImage] = useState<ProcessedImage | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<PesticideLabelReport | null>(null);
  const [reportLanguage, setReportLanguage] = useState<Language | null>(null);

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const requestSeqRef = useRef(0);
  const autoLangAttemptedRef = useRef<Language | null>(null);

  async function handleSelectedFile(file: File | undefined) {
    if (!file) return;
    requestSeqRef.current += 1;
    setLoading(false);
    setError(null);
    setReport(null);
    setReportLanguage(null);
    autoLangAttemptedRef.current = null;
    try {
      const processed = await processImageFile(file, language);
      setImage(processed);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : language === "hi"
          ? "चुनी गई फ़ोटो प्रोसेस नहीं हो सकी।"
          : "Could not process selected photo."
      );
    }
  }

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    await handleSelectedFile(file);
  }

  async function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    await handleSelectedFile(file);
  }

  async function runScanLabel(targetLanguage: Language) {
    if (!image) return;
    const reqId = ++requestSeqRef.current;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/pesticide-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: image.base64,
          mimeType: image.mimeType,
          crop: selectedCrop,
          reportedProblem: selectedProblem,
          customProblem: customProblem.trim(),
          language: targetLanguage,
        }),
      });

      const data = await res.json();
      if (reqId !== requestSeqRef.current) return;
      if (!res.ok) {
        throw new Error(data?.error || t.common.errorTitle);
      }
      if (!data?.labelReport) {
        throw new Error(t.common.errorTitle);
      }
      setReport(data.labelReport as PesticideLabelReport);
      setReportLanguage(targetLanguage);
    } catch (err) {
      if (reqId !== requestSeqRef.current) return;
      setError(err instanceof Error ? err.message : t.common.errorTitle);
    } finally {
      if (reqId === requestSeqRef.current) {
        setLoading(false);
      }
    }
  }

  async function handleScanLabel() {
    autoLangAttemptedRef.current = language;
    await runScanLabel(language);
  }

  useEffect(() => {
    if (
      report &&
      reportLanguage &&
      reportLanguage !== language &&
      autoLangAttemptedRef.current !== language &&
      image &&
      !loading
    ) {
      autoLangAttemptedRef.current = language;
      void runScanLabel(language);
    }
  }, [language, report, reportLanguage, image, loading]);

  function handleClear() {
    requestSeqRef.current += 1;
    setLoading(false);
    setImage(null);
    setReport(null);
    setReportLanguage(null);
    autoLangAttemptedRef.current = null;
    setError(null);
  }

  const fieldEntries: { key: keyof PesticideLabelReport["extractedInfo"]; label: string }[] = [
    { key: "productName", label: t.labelScanner.fields.productName },
    { key: "activeIngredient", label: t.labelScanner.fields.activeIngredient },
    { key: "cropsMentionedOnLabel", label: t.labelScanner.fields.cropsMentionedOnLabel },
    { key: "targetPestOrDisease", label: t.labelScanner.fields.targetPestOrDisease },
    { key: "toxicityClassOrColorBand", label: t.labelScanner.fields.toxicityClassOrColorBand },
    { key: "waitingPeriodOrPhi", label: t.labelScanner.fields.waitingPeriodOrPhi },
  ];

  const dropLabel =
    language === "hi"
      ? "दवा के लेबल की फ़ोटो यहाँ छोड़ें या नीचे से चुनें"
      : "Drag & drop label photo here or use the buttons below";

  const verifiedRows = report
    ? fieldEntries.filter(({ key }) => !isUnverifiedValue(report.extractedInfo[key] || ""))
    : [];

  const unverifiedFieldLabels = report
    ? fieldEntries
        .filter(({ key }) => isUnverifiedValue(report.extractedInfo[key] || ""))
        .map(({ label }) => label)
    : [];

  const combinedUnverifiedList = report
    ? Array.from(new Set([...unverifiedFieldLabels, ...(report.unverifiedItems || [])]))
    : [];

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] min-h-[40px] mb-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.common.backToHome}</span>
        </button>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14261C]">
          {t.labelScanner.title}
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D50] mt-1">{t.labelScanner.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Selection & Upload Panel */}
        <div className="lg:col-span-5 bg-white border border-[#DDE4DC] rounded-2xl p-5 sm:p-6 space-y-6">
          {/* Step 1: Select Crop */}
          <div>
            <h2 className="font-display text-base font-bold text-[#14261C] mb-3">
              {t.labelScanner.step1CropTitle}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CROP_OPTIONS.map((crop) => {
                const isSelected = selectedCrop === crop;
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => setSelectedCrop(crop)}
                    className={`min-h-[46px] px-3 py-2 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-1.5 text-center ${
                      isSelected
                        ? "bg-gradient-to-br from-[#15803D] to-[#14532D] border-[#14532D] text-white shadow-xs"
                        : "bg-[#F7F9F5] border-[#DDE4DC] text-[#14261C] hover:border-[#15803D]"
                    }`}
                  >
                    <Sprout className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.cropScanner.crops[crop]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Select Reported Problem */}
          <div className="pt-5 border-t border-[#EDF1EC] space-y-3">
            <h2 className="font-display text-base font-bold text-[#14261C]">
              {t.labelScanner.step2ProblemTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PROBLEM_OPTIONS.map((problem) => {
                const isSelected = selectedProblem === problem;
                return (
                  <button
                    key={problem}
                    type="button"
                    onClick={() => setSelectedProblem(problem)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all flex items-center gap-2 text-left ${
                      isSelected
                        ? "bg-[#14261C] border-[#14261C] text-white"
                        : "bg-[#F7F9F5] border-[#DDE4DC] text-[#14261C] hover:border-[#15803D]"
                    }`}
                  >
                    <Bug className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t.labelScanner.problems[problem]}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="custom-problem-input"
                className="block text-xs font-semibold text-[#4A5D50] mb-1.5"
              >
                {t.labelScanner.customProblemLabel}
              </label>
              <input
                id="custom-problem-input"
                type="text"
                value={customProblem}
                onChange={(e) => setCustomProblem(e.target.value)}
                placeholder={t.labelScanner.customProblemPlaceholder}
                className="w-full min-h-[44px] rounded-xl border border-[#CFD8CE] bg-[#FAFBF9] px-3.5 py-2 text-sm text-[#14261C] placeholder:text-[#78897D] focus:outline-2 focus:outline-[#15803D]"
              />
            </div>
          </div>

          {/* Step 3: Upload Label Image */}
          <div className="pt-5 border-t border-[#EDF1EC]">
            <h2 className="font-display text-base font-bold text-[#14261C] mb-3">
              {t.labelScanner.step3PhotoTitle}
            </h2>

            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {!image ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`rounded-2xl border-2 border-dashed p-5 text-center space-y-4 transition-colors ${
                  isDragging
                    ? "border-[#B45309] bg-[#FDF5E4]"
                    : "border-[#D9CEB8] bg-[#FCF9F2]"
                }`}
              >
                <div className="flex justify-center">
                  <LabelScanIllustration className="w-24 h-24" />
                </div>
                <p className="text-sm font-medium text-[#4A3F35] flex items-center justify-center gap-1.5">
                  <UploadCloud className="w-4 h-4 text-[#9A5B13] shrink-0" />
                  <span>{dropLabel}</span>
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Camera className="w-4 h-4 shrink-0" />
                    <span>{t.labelScanner.takePhoto}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#EFF3ED] border border-[#CFD8CE] text-[#14261C] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <ImagePlus className="w-4 h-4 shrink-0" />
                    <span>{t.labelScanner.uploadPhoto}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative bg-[#10261A] border border-[#DDE4DC] rounded-2xl overflow-hidden flex items-center justify-center">
                  <img
                    src={image.previewUrl}
                    alt="Uploaded pesticide label preview"
                    className="w-full max-h-72 object-contain"
                  />
                  {loading && (
                    <div className="absolute inset-0 bg-[#0F3D24]/30 pointer-events-none overflow-hidden">
                      <div className="w-full h-1/2 bg-gradient-to-b from-transparent via-[#FBBF24]/35 to-transparent border-b-2 border-[#FDE68A] animate-scan-sweep" />
                    </div>
                  )}
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => galleryInputRef.current?.click()}
                    className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#F6F8F4] hover:bg-[#EAEFE7] border border-[#CFD8CE] text-[#14261C] font-semibold text-sm transition-colors disabled:opacity-50"
                  >
                    {t.labelScanner.changePhoto}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleClear}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[#FEF2F2] border border-[#E5D5D5] text-[#B91C1C] font-semibold text-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{t.labelScanner.clearPhoto}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!image || loading}
            onClick={handleScanLabel}
            className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#15803D] to-[#14532D] hover:from-[#166534] hover:to-[#0F3D24] disabled:from-[#B8C7BA] disabled:to-[#B8C7BA] disabled:cursor-not-allowed text-white font-bold text-base flex items-center justify-center gap-2.5 transition-all shadow-xs"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                <span>{t.labelScanner.scanning}</span>
              </>
            ) : (
              <>
                <FileText className="w-5 h-5 shrink-0" />
                <span>{t.labelScanner.scanButton}</span>
              </>
            )}
          </button>

          <div className="pt-4 border-t border-[#EDF1EC]">
            <p className="text-xs font-bold text-[#4A5D50] mb-2">{t.labelScanner.tipsTitle}</p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A5D50]">
              {t.labelScanner.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-semibold text-[#15803D] tabular-nums">{i + 1}.</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Label Report Panel */}
        <div className="lg:col-span-7 bg-white border border-[#DDE4DC] rounded-2xl p-5 sm:p-7 min-h-[520px]">
          {error && (
            <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#991B1B]">{t.common.errorTitle}</p>
                  <p className="text-sm text-[#7F1D1D] mt-0.5">{error}</p>
                </div>
              </div>
              {image && (
                <button
                  type="button"
                  onClick={handleScanLabel}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-white border border-[#FCA5A5] text-sm font-semibold text-[#991B1B] hover:bg-[#FEE2E2] flex items-center gap-1.5 shrink-0"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{t.common.retry}</span>
                </button>
              )}
            </div>
          )}

          {loading && (
            <div className="py-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#FDF6EB] flex items-center justify-center text-[#9A5B13] shrink-0">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#14261C]">
                    {t.labelScanner.scanning}
                  </p>
                  <p className="text-xs sm:text-sm text-[#54685B]">
                    {t.cropScanner.crops[selectedCrop]} · {t.labelScanner.problems[selectedProblem]}
                  </p>
                </div>
              </div>
              <div className="space-y-4 animate-pulse">
                <div className="h-32 rounded-xl bg-[#F2F6F1]" />
                <div className="h-40 rounded-xl bg-[#F2F6F1]" />
                <div className="h-28 rounded-xl bg-[#F2F6F1]" />
              </div>
            </div>
          )}

          {!loading && !report && !error && (
            <div className="py-16 text-center space-y-4">
              <div className="flex justify-center">
                <ReportEmptyIllustration className="w-32 h-24" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#14261C]">
                {t.labelScanner.emptyStateTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#4A5D50] max-w-md mx-auto leading-relaxed">
                {t.labelScanner.emptyStateDesc}
              </p>
            </div>
          )}

          {!loading && report && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Unclear Label Alert */}
              {!report.isReadableLabel && (
                <div className="rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base font-semibold text-[#78350F] leading-relaxed">
                    {t.labelScanner.unreadableBanner}
                  </p>
                </div>
              )}

              {/* 1. Crop & Problem Comparison */}
              <section className="rounded-2xl border border-[#DDE4DC] bg-[#FAFBF9] p-5 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#14261C]">
                    {t.labelScanner.comparisonTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-[#DDE4DC] bg-white p-4 space-y-2">
                    <div className="text-xs font-semibold text-[#54685B]">
                      {t.labelScanner.selectedCropLabel}:{" "}
                      <span className="text-[#14261C] font-bold">
                        {t.cropScanner.crops[selectedCrop]}
                      </span>
                    </div>
                    <MatchBadge
                      status={report.cropProblemComparison.cropMatchStatus}
                      label={
                        t.labelScanner.matchLabels[report.cropProblemComparison.cropMatchStatus] ||
                        t.labelScanner.matchLabels.unable_to_verify
                      }
                    />
                    <p className="text-sm text-[#3D5043] leading-relaxed">
                      {report.cropProblemComparison.cropMatchExplanation}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DDE4DC] bg-white p-4 space-y-2">
                    <div className="text-xs font-semibold text-[#54685B]">
                      {t.labelScanner.selectedProblemLabel}:{" "}
                      <span className="text-[#14261C] font-bold">
                        {t.labelScanner.problems[selectedProblem]}
                      </span>
                    </div>
                    <MatchBadge
                      status={report.cropProblemComparison.problemMatchStatus}
                      label={
                        t.labelScanner.matchLabels[
                          report.cropProblemComparison.problemMatchStatus
                        ] || t.labelScanner.matchLabels.unable_to_verify
                      }
                    />
                    <p className="text-sm text-[#3D5043] leading-relaxed">
                      {report.cropProblemComparison.problemMatchExplanation}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#F3E1BE] bg-[#FEF9EE] p-3.5 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-medium text-[#78350F] leading-relaxed">
                    {report.cropProblemComparison.offLabelWarning}
                  </p>
                </div>
              </section>

              {/* 2. Verified Information from Label */}
              <section className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#14261C]">
                    {t.labelScanner.verifiedTitle}
                  </h2>
                </div>

                {verifiedRows.length > 0 ? (
                  <div className="border border-[#DDE4DC] rounded-xl divide-y divide-[#EDF1EC] overflow-hidden">
                    {verifiedRows.map(({ key, label }) => (
                      <div
                        key={key}
                        className="p-3.5 sm:px-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 bg-white"
                      >
                        <div className="sm:col-span-5 text-xs sm:text-sm font-semibold text-[#4A5D50]">
                          {label}
                        </div>
                        <div className="sm:col-span-7 text-sm font-semibold text-[#14261C]">
                          {report.extractedInfo[key]}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#F3E1BE] bg-[#FEF9EE] p-4 flex items-center gap-2.5 text-sm font-semibold text-[#9A5B13]">
                    <HelpCircle className="w-5 h-5 shrink-0" />
                    <span>{t.labelScanner.matchLabels.unable_to_verify}</span>
                  </div>
                )}
              </section>

              {/* 3. Information That Could Not Be Verified */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FEF6E6] flex items-center justify-center text-[#B45309] shrink-0">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14261C]">
                    {t.labelScanner.unverifiedTitle}
                  </h3>
                </div>

                {combinedUnverifiedList.length > 0 ? (
                  <div className="rounded-xl border border-[#F3E1BE] bg-[#FEF9EE] p-4 space-y-2">
                    {combinedUnverifiedList.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-3 text-sm text-[#4A3F35] pb-2 last:pb-0 border-b last:border-b-0 border-[#F3E1BE]/70"
                      >
                        <span className="font-medium">{item}</span>
                        <span className="text-xs font-bold text-[#9A5B13] shrink-0">
                          {t.labelScanner.matchLabels.unable_to_verify}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#3D5043]">{t.labelScanner.allVerifiedNote}</p>
                )}
              </section>

              {/* 4. Safety Warnings */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FEF2F2] flex items-center justify-center text-[#B91C1C] shrink-0">
                    <AlertOctagon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#991B1B]">
                    {t.labelScanner.warningsTitle}
                  </h3>
                </div>
                <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2]/60 p-4 space-y-2">
                  {report.safetyWarnings.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#7F1D1D]"
                    >
                      <span className="font-bold text-[#B91C1C]">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Precautions & Instructions */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14261C]">
                    {t.labelScanner.precautionsTitle}
                  </h3>
                </div>
                <div className="rounded-xl border border-[#D4E4D5] bg-[#F5FAF5] p-4 space-y-2.5">
                  {report.precautionsAndInstructions.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#223B2B]"
                    >
                      <span className="font-bold text-[#15803D] tabular-nums shrink-0">
                        {i + 1}.
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Simple Hindi Explanation */}
              <section className="rounded-2xl border border-[#15803D]/30 bg-gradient-to-br from-[#EEF7EF] to-[#F7FAF6] p-5 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#15803D] flex items-center justify-center text-white shrink-0">
                    <Languages className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14261C]">
                    {t.labelScanner.hindiExplanationTitle}
                  </h3>
                </div>
                <p className="text-base text-[#14261C] leading-relaxed font-medium">
                  {report.simpleHindiExplanation}
                </p>
              </section>

              {/* First Aid */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-2.5">
                <h3 className="font-display text-lg font-bold text-[#14261C]">
                  {t.labelScanner.firstAidTitle}
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-[#3D5043] pl-1">
                  {report.firstAidAndEmergency.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#9A5B13]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Official Label Reminder */}
              <section className="rounded-xl border border-[#CFE0D1] bg-[#F1F7F1] p-4 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[#14532D] mb-0.5">
                    {t.labelScanner.safetyNoticeTitle}
                  </p>
                  <p className="text-sm text-[#1E3A2B] leading-relaxed">{report.safetyNotice}</p>
                </div>
              </section>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
