import {
  ArrowLeft,
  Calendar,
  Droplets,
  Eye,
  PhoneCall,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { BIHAR_CROP_GUIDES, type CropGuideEntry } from "../data/cropGuideData";
import type { Language } from "../types";
import type { UIStrings } from "../data/translations";

interface CropGuideProps {
  language: Language;
  t: UIStrings;
  onBack: () => void;
}

export function CropGuide({ language, t, onBack }: CropGuideProps) {
  const [selectedId, setSelectedId] = useState<CropGuideEntry["id"]>("rice");

  const activeGuide =
    BIHAR_CROP_GUIDES.find((g) => g.id === selectedId) ?? BIHAR_CROP_GUIDES[0];

  const guideSections = [
    {
      title: t.cropGuide.seedAndSoilTitle,
      items: activeGuide.seedAndSoil[language],
      icon: Sprout,
    },
    {
      title: t.cropGuide.waterCareTitle,
      items: activeGuide.waterCare[language],
      icon: Droplets,
    },
    {
      title: t.cropGuide.scoutingTitle,
      items: activeGuide.scouting[language],
      icon: Eye,
    },
    {
      title: t.cropGuide.safePracticesTitle,
      items: activeGuide.safePractices[language],
      icon: ShieldCheck,
    },
  ];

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
          {t.cropGuide.title}
        </h1>
        <p className="text-sm sm:text-base text-[#4A5D50] mt-1">{t.cropGuide.subtitle}</p>
      </div>

      {/* Crop Tabs */}
      <div className="bg-white border border-[#DDE4DC] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-sm font-bold text-[#14261C]">{t.cropGuide.selectCropLabel}</span>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#4A5D50]">
            <Calendar className="w-4 h-4 text-[#15803D] shrink-0" />
            <span>
              {t.cropGuide.seasonLabel}:{" "}
              <strong className="text-[#14261C]">{activeGuide.season[language]}</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {BIHAR_CROP_GUIDES.map((crop) => {
            const isSelected = crop.id === selectedId;
            return (
              <button
                key={crop.id}
                type="button"
                onClick={() => setSelectedId(crop.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border transition-all whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  isSelected
                    ? "bg-gradient-to-br from-[#15803D] to-[#14532D] border-[#14532D] text-white shadow-xs"
                    : "bg-[#F6F8F4] border-[#DDE4DC] text-[#14261C] hover:border-[#15803D] hover:bg-[#EFF5EE]"
                }`}
              >
                <Sprout className="w-4 h-4 shrink-0" />
                <span>{crop.name[language]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Care Blocks */}
      <motion.div
        key={selectedId}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {guideSections.map((section, idx) => {
          const Icon = section.icon;
          return (
            <section
              key={idx}
              className="bg-white border border-[#DDE4DC] rounded-2xl p-5 sm:p-6 space-y-3.5"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-[#EDF1EC]">
                <div className="w-9 h-9 rounded-xl bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#14261C]">
                  {section.title}
                </h2>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#3D5043] leading-relaxed">
                {section.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2.5">
                    <span className="font-semibold text-[#15803D] tabular-nums shrink-0">
                      {itemIdx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </motion.div>

      {/* Bihar Support Directory */}
      <section className="bg-[#EFECE3] border border-[#DDD7C8] rounded-2xl p-5 sm:p-7 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-white border border-[#DDD7C8] flex items-center justify-center text-[#4A3F35] shrink-0">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-[#14261C]">
              {t.cropGuide.expertSupportTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#4A3F35] mt-1">
              {t.cropGuide.expertSupportDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.cropGuide.helplineItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#DDD7C8] rounded-xl p-4 space-y-1.5"
            >
              <p className="text-xs font-semibold text-[#5E5246]">{item.label}</p>
              <p className="font-display text-lg font-bold text-[#15803D] tabular-nums">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-[#4A3F35] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
