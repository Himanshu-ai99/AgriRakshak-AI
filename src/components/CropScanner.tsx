import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  Eye,
  HelpCircle,
  ImagePlus,
  Loader2,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Sprout,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import type { CropScanReport, CropType, Language } from "../types";
import type { UIStrings } from "../data/translations";
import { processImageFile, type ProcessedImage } from "../utils/imageUtils";
import { LeafScanIllustration, ReportEmptyIllustration } from "./Illustrations";

interface CropScannerProps {
  language: Language;
  t: UIStrings;
  onBack: () => void;
}

const CROP_OPTIONS: CropType[] = ["Rice", "Wheat", "Maize", "Potato", "Tomato", "Other"];

export function CropScanner({ language, t, onBack }: CropScannerProps) {
  const [selectedCrop, setSelectedCrop] = useState<CropType>("Rice");
  const [notes, setNotes] = useState("");
  const [image, setImage] = useState<ProcessedImage | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<CropScanReport | null>(null);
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

  async function runAnalyze(targetLanguage: Language) {
    if (!image) return;
    const reqId = ++requestSeqRef.current;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/crop-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: image.base64,
          mimeType: image.mimeType,
          crop: selectedCrop,
          language: targetLanguage,
          notes: notes.trim(),
        }),
      });

      const data = await res.json();
      if (reqId !== requestSeqRef.current) return;
      if (!res.ok) {
        throw new Error(data?.error || t.common.errorTitle);
      }
      if (!data?.report) {
        throw new Error(t.common.errorTitle);
      }
      setReport(data.report as CropScanReport);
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

  async function handleAnalyze() {
    autoLangAttemptedRef.current = language;
    await runAnalyze(language);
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
      void runAnalyze(language);
    }
  }, [language, report, reportLanguage, image, loading]);

  function handleClearImage() {
    requestSeqRef.current += 1;
    setLoading(false);
    setImage(null);
    setReport(null);
    setReportLanguage(null);
    autoLangAttemptedRef.current = null;
    setError(null);
  }

  const dropLabel =
    language === "hi"
      ? "यहाँ पत्ते की फ़ोटो खींचकर छोड़ें या नीचे बटन दबाएं"
      : "Drag & drop leaf photo here or use the buttons below";

  const callLabel =
    language === "hi" ? "किसान कॉल सेंटर: 1800-180-1551" : "Kisan Call Centre: 1800-180-1551";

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
          {t.cropScanner.title}
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D50] mt-1">{t.cropScanner.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Input Panel */}
        <div className="lg:col-span-5 bg-white border border-[#DDE4DC] rounded-2xl p-5 sm:p-6 space-y-6">
          {/* Step 1: Crop Selection */}
          <div>
            <h2 className="font-display text-base font-bold text-[#14261C] mb-3">
              {t.cropScanner.step1Title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CROP_OPTIONS.map((crop) => {
                const isSelected = selectedCrop === crop;
                return (
                  <button
                    key={crop}
                    type="button"
                    onClick={() => setSelectedCrop(crop)}
                    className={`min-h-[48px] px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all flex items-center justify-center gap-2 text-center ${
                      isSelected
                        ? "bg-gradient-to-br from-[#15803D] to-[#14532D] border-[#14532D] text-white shadow-xs"
                        : "bg-[#F7F9F5] border-[#DDE4DC] text-[#14261C] hover:border-[#15803D] hover:bg-[#EFF5EE]"
                    }`}
                  >
                    <Sprout className="w-4 h-4 shrink-0" />
                    <span className="truncate">{t.cropScanner.crops[crop]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Modern Photo Capture & Drag-Drop Upload */}
          <div className="pt-5 border-t border-[#EDF1EC]">
            <h2 className="font-display text-base font-bold text-[#14261C] mb-3">
              {t.cropScanner.step2Title}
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
                    ? "border-[#15803D] bg-[#EAF4EC]"
                    : "border-[#C4D3C4] bg-[#F7FAF6]"
                }`}
              >
                <div className="flex justify-center">
                  <LeafScanIllustration className="w-24 h-24" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-[#3D5043] flex items-center justify-center gap-1.5">
                    <UploadCloud className="w-4 h-4 text-[#15803D] shrink-0" />
                    <span>{dropLabel}</span>
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Camera className="w-4 h-4 shrink-0" />
                    <span>{t.cropScanner.takePhoto}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => galleryInputRef.current?.click()}
                    className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#EFF3ED] border border-[#CFD8CE] text-[#14261C] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <ImagePlus className="w-4 h-4 shrink-0" />
                    <span>{t.cropScanner.uploadPhoto}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative bg-[#10261A] border border-[#DDE4DC] rounded-2xl overflow-hidden flex items-center justify-center">
                  <img
                    src={image.previewUrl}
                    alt="Selected crop leaf preview"
                    className="w-full max-h-72 object-contain"
                  />
                  {loading && (
                    <div className="absolute inset-0 bg-[#0F3D24]/30 pointer-events-none overflow-hidden">
                      <div className="w-full h-1/2 bg-gradient-to-b from-transparent via-[#4ADE80]/35 to-transparent border-b-2 border-[#86EFAC] animate-scan-sweep" />
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs text-[#4A5D50] px-1">
                  <span className="font-semibold text-[#15803D]">
                    {t.cropScanner.crops[selectedCrop]}
                  </span>
                  <span>{language === "hi" ? "JPG · तैयार" : "JPG · Ready"}</span>
                </div>
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => galleryInputRef.current?.click()}
                    className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-[#F6F8F4] hover:bg-[#EAEFE7] border border-[#CFD8CE] text-[#14261C] font-semibold text-sm transition-colors disabled:opacity-50"
                  >
                    {t.cropScanner.changePhoto}
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleClearImage}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[#FEF2F2] border border-[#E5D5D5] text-[#B91C1C] font-semibold text-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{t.cropScanner.clearPhoto}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Optional Field Notes */}
          <div className="pt-5 border-t border-[#EDF1EC]">
            <label
              htmlFor="crop-notes"
              className="block text-sm font-semibold text-[#14261C] mb-2"
            >
              {t.cropScanner.notesLabel}
            </label>
            <textarea
              id="crop-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.cropScanner.notesPlaceholder}
              className="w-full rounded-xl border border-[#CFD8CE] bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#14261C] placeholder:text-[#78897D] focus:outline-2 focus:outline-[#15803D]"
            />
          </div>

          {/* Analyze Button */}
          <button
            type="button"
            disabled={!image || loading}
            onClick={handleAnalyze}
            className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#15803D] to-[#14532D] hover:from-[#166534] hover:to-[#0F3D24] disabled:from-[#B8C7BA] disabled:to-[#B8C7BA] disabled:cursor-not-allowed text-white font-bold text-base flex items-center justify-center gap-2.5 transition-all shadow-xs"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                <span>{t.cropScanner.analyzing}</span>
              </>
            ) : (
              <>
                <Eye className="w-5 h-5 shrink-0" />
                <span>{t.cropScanner.analyzeButton}</span>
              </>
            )}
          </button>

          {/* Photo Tips */}
          <div className="pt-4 border-t border-[#EDF1EC]">
            <p className="text-xs font-bold text-[#4A5D50] mb-2">
              {t.cropScanner.photoTipsTitle}
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A5D50]">
              {t.cropScanner.photoTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-semibold text-[#15803D] tabular-nums">{i + 1}.</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Report Panel */}
        <div className="lg:col-span-7 bg-white border border-[#DDE4DC] rounded-2xl p-5 sm:p-7 min-h-[460px]">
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
                  onClick={handleAnalyze}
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
                <div className="w-11 h-11 rounded-xl bg-[#EAF4EC] flex items-center justify-center text-[#15803D] shrink-0">
                  <Loader2 className="w-6 h-6 animate-spin" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#14261C]">
                    {t.cropScanner.analyzing}
                  </p>
                  <p className="text-xs sm:text-sm text-[#54685B]">
                    {t.cropScanner.crops[selectedCrop]}
                  </p>
                </div>
              </div>
              <div className="space-y-4 animate-pulse">
                <div className="h-20 rounded-xl bg-[#F2F6F1]" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="h-24 rounded-xl bg-[#F2F6F1]" />
                  <div className="h-24 rounded-xl bg-[#F2F6F1]" />
                </div>
                <div className="h-28 rounded-xl bg-[#F2F6F1]" />
              </div>
            </div>
          )}

          {!loading && !report && !error && (
            <div className="py-14 text-center space-y-4">
              <div className="flex justify-center">
                <ReportEmptyIllustration className="w-32 h-24" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#14261C]">
                {t.cropScanner.emptyStateTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#4A5D50] max-w-md mx-auto leading-relaxed">
                {t.cropScanner.emptyStateDesc}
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
              {/* Report Banner Header */}
              <div className="rounded-2xl bg-gradient-to-br from-[#F1F7F1] to-[#E6F1E7] border border-[#CFE0D1] p-5 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#15803D]">
                  <span>{t.cropScanner.crops[selectedCrop]}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {report.isPlantLeaf && report.imageQuality === "clear"
                      ? language === "hi"
                        ? "पत्ते की साफ़ छवि"
                        : "Clear Leaf Photo"
                      : language === "hi"
                      ? "स्पष्टता की सीमा"
                      : "Limited Photo Clarity"}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#14261C]">
                  {t.cropScanner.reportTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#274031] leading-relaxed">
                  {report.summary}
                </p>
              </div>

              {(!report.isPlantLeaf || report.imageQuality === "unclear") && (
                <div className="rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-[#78350F] leading-relaxed">
                    {t.cropScanner.notCropWarning}
                  </p>
                </div>
              )}

              {/* 1. Visible Symptoms */}
              <section className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
                    <Eye className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14261C]">
                    {t.cropScanner.sections.visibleSymptoms}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm sm:text-base text-[#3D5043] pl-1">
                  {report.visibleSymptoms.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#15803D] tabular-nums shrink-0">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 2. Possible Crop Problems */}
              {report.possibleProblems.length > 0 && (
                <section className="pt-5 border-t border-[#EDF1EC] space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FEF6E6] flex items-center justify-center text-[#B45309] shrink-0">
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#14261C]">
                      {t.cropScanner.sections.possibleProblems}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {report.possibleProblems.map((prob, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl border border-[#DDE4DC] bg-[#FAFBF9] space-y-1.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display font-bold text-[#14261C] text-base">
                            {prob.name}
                          </span>
                          <span className="text-xs font-semibold text-[#9A5B13]">
                            {prob.likelihoodNote}
                          </span>
                        </div>
                        <p className="text-sm text-[#4A5D50] leading-relaxed">{prob.reason}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 3. Uncertainty */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#FEF6E6] flex items-center justify-center text-[#B45309] shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14261C]">
                    {t.cropScanner.sections.uncertainty}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#4A3F35] bg-[#FEF9EE] border border-[#F3E1BE] rounded-xl p-4 leading-relaxed">
                  {report.uncertainty}
                </p>
              </section>

              {/* 4. Other Possible Explanations */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-3">
                <h3 className="font-display text-lg font-bold text-[#14261C]">
                  {t.cropScanner.sections.otherExplanations}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {report.otherPossibleExplanations.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#E5E9E2] bg-[#FAFBF9] p-3.5 text-sm text-[#3D5043] flex items-start gap-2"
                    >
                      <span className="font-bold text-[#6B5E52] shrink-0">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Safe Preventive Steps */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14261C]">
                    {t.cropScanner.sections.preventiveSteps}
                  </h3>
                </div>
                <div className="rounded-xl border border-[#D4E4D5] bg-[#F5FAF5] p-4 space-y-2.5">
                  {report.preventiveSteps.map((step, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-[#223B2B]">
                      <span className="font-bold text-[#15803D] tabular-nums shrink-0">
                        {i + 1}.
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. When to Contact Expert */}
              <section className="pt-5 border-t border-[#EDF1EC] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#EFECE3] flex items-center justify-center text-[#4A3F35] shrink-0">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#14261C]">
                      {t.cropScanner.sections.whenToContactExpert}
                    </h3>
                  </div>
                  <a
                    href="tel:18001801551"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#15803D] hover:underline tabular-nums"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{callLabel}</span>
                  </a>
                </div>
                <ul className="space-y-2 text-sm sm:text-base text-[#3D5043] pl-1">
                  {report.whenToContactExpert.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-semibold text-[#14261C]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Important Safety Notice */}
              <section className="rounded-xl border border-[#CFE0D1] bg-[#F1F7F1] p-4 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[#14532D] mb-0.5">
                    {t.cropScanner.sections.safetyNotice}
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
