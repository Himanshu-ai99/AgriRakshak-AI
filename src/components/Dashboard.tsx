import {
  ArrowRight,
  BookOpenCheck,
  MessageSquareText,
  PhoneCall,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Sprout,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { ViewId } from "../types";
import type { UIStrings } from "../data/translations";
import { FarmerChatCardIllustration } from "./Illustrations";

interface DashboardProps {
  language: "en" | "hi";
  onNavigate: (view: ViewId) => void;
  t: UIStrings;
}

function ImageWithFallback({
  src,
  alt,
  className,
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className: string;
  fallbackLabel: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-[#E4EFE5] to-[#D6E6D7] flex flex-col items-center justify-center p-4 text-center`}
      >
        <Sprout className="w-10 h-10 text-[#15803D] mb-2" />
        <span className="text-sm font-medium text-[#14261C]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function Dashboard({ language, onNavigate, t }: DashboardProps) {
  const isHindi = language === "hi";

  const featureCards: {
    id: ViewId;
    index: string;
    title: string;
    subtitle: string;
    summary: string;
    icon: typeof ScanLine;
    imageSrc?: string;
    imageAlt?: string;
  }[] = [
    {
      id: "crop-scanner",
      index: "01",
      title: t.dashboard.cards.cropScanner.title,
      subtitle: t.dashboard.cards.cropScanner.subtitle,
      summary: t.dashboard.cards.cropScanner.summary,
      icon: ScanLine,
      imageSrc: "/src/assets/images/crop_scanner_leaf_1796450310865.jpg",
      imageAlt: t.dashboard.cards.cropScanner.title,
    },
    {
      id: "pesticide-scanner",
      index: "02",
      title: t.dashboard.cards.labelScanner.title,
      subtitle: t.dashboard.cards.labelScanner.subtitle,
      summary: t.dashboard.cards.labelScanner.summary,
      icon: ShieldAlert,
      imageSrc: "/src/assets/images/pesticide_safety_gear_1796450310863.jpg",
      imageAlt: t.dashboard.cards.labelScanner.title,
    },
    {
      id: "farmer-chat",
      index: "03",
      title: t.dashboard.cards.farmerChat.title,
      subtitle: t.dashboard.cards.farmerChat.subtitle,
      summary: t.dashboard.cards.farmerChat.summary,
      icon: MessageSquareText,
    },
    {
      id: "crop-guide",
      index: "04",
      title: t.dashboard.cards.cropGuide.title,
      subtitle: t.dashboard.cards.cropGuide.subtitle,
      summary: t.dashboard.cards.cropGuide.summary,
      icon: BookOpenCheck,
      imageSrc: "/src/assets/images/farmer_guide_crops_1796450311588.jpg",
      imageAlt: t.dashboard.cards.cropGuide.title,
    },
  ];

  const highlights = isHindi
    ? [
        {
          title: "मुख्य बिहार फसलें",
          detail: "धान, गेहूं, मक्का, आलू, टमाटर और अन्य फसलों की पत्ती जांच",
        },
        {
          title: "सुरक्षित लेबल रीडर",
          detail: "केवल साफ़ छपी दवा जानकारी; अधूरी जानकारी 'सत्यापित नहीं'",
        },
        {
          title: "हिंदी और अंग्रेजी",
          detail: "ग्रामीण किसानों के लिए सरल भाषा और टोल-फ्री KVK सहायता",
        },
      ]
    : [
        {
          title: "Major Bihar Crops",
          detail: "Leaf observation for Rice, Wheat, Maize, Potato, Tomato & Other",
        },
        {
          title: "Strict Label Verification",
          detail: "Reads only legible print; unclear fields flagged Unable to verify",
        },
        {
          title: "Hindi & English Ready",
          detail: "Simple language for rural farmers with KVK helpline guidance",
        },
      ];

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Green Gradient Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0D3821] via-[#14532D] to-[#1A6D3C] text-white border border-[#14532D]">
        {/* Subtle Botanical Line Curves */}
        <svg
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-0 bottom-0 w-96 h-64 opacity-15 pointer-events-none"
          aria-hidden="true"
        >
          <path d="M-20 380C80 280 180 260 310 170" stroke="#86EFAC" strokeWidth="1.5" />
          <path d="M-20 420C110 310 210 295 360 210" stroke="#86EFAC" strokeWidth="1.2" />
          <circle cx="95" cy="95" r="78" stroke="#A7F3D0" strokeWidth="1" />
        </svg>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-11 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-wide text-[#A7F3D0] mb-2.5">
              {t.hero.regionNote}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-bold tracking-tight text-white leading-[1.12] text-balance mb-4">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-[17px] text-[#E2F3E7] leading-relaxed max-w-2xl mb-8">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate("crop-scanner")}
                className="min-h-[50px] px-6 py-3 rounded-xl bg-white hover:bg-[#ECFDF5] active:scale-[0.99] text-[#14532D] font-bold text-base flex items-center justify-center gap-2.5 transition-all whitespace-nowrap shrink-0 shadow-sm"
              >
                <ScanLine className="w-5 h-5 shrink-0" />
                <span>{t.hero.primaryCta}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("pesticide-scanner")}
                className="min-h-[50px] px-6 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/30 text-white font-semibold text-base flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldAlert className="w-5 h-5 text-[#FDE68A] shrink-0" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px] lg:min-h-full bg-[#104126]">
            <ImageWithFallback
              src="/src/assets/images/hero_bihar_farmland_1796450310863.jpg"
              alt="Green rice and wheat fields in Bihar"
              fallbackLabel={t.brandName}
              className="w-full h-full object-cover"
            />
            <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#186336] to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Clean Value Pillars Strip */}
      <section className="bg-white border border-[#DDE4DC] rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EDF1EC]">
        {highlights.map((item, idx) => (
          <div key={idx} className="p-4 sm:p-5 flex items-start gap-3">
            <span className="font-display text-sm font-bold text-[#15803D] tabular-nums mt-0.5 shrink-0">
              0{idx + 1}
            </span>
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold text-[#14261C]">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5D50] mt-0.5 leading-relaxed">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Main 4 Feature Cards */}
      <section aria-labelledby="dashboard-tools-heading">
        <div className="mb-5">
          <h2
            id="dashboard-tools-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#14261C] tracking-tight"
          >
            {t.dashboard.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5E51] mt-1">
            {t.dashboard.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="group text-left bg-white border border-[#DDE4DC] hover:border-[#15803D] rounded-2xl overflow-hidden flex flex-col transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <div className="aspect-[4/3] w-full bg-[#EDF3EB] overflow-hidden border-b border-[#DDE4DC] relative">
                  {card.imageSrc ? (
                    <ImageWithFallback
                      src={card.imageSrc}
                      alt={card.imageAlt || card.title}
                      fallbackLabel={card.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  ) : (
                    <FarmerChatCardIllustration language={language} />
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#54685B] mb-2">
                    <Icon className="w-4 h-4 text-[#15803D] shrink-0" />
                    <span className="tabular-nums">{card.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{card.subtitle}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14261C] mb-2 group-hover:text-[#15803D] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#4A5D50] leading-relaxed flex-1">
                    {card.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#EDF1EC] flex items-center justify-between text-sm font-bold text-[#15803D]">
                    <span>{t.dashboard.openTool}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Safe Farming Commitment + Helpline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white border border-[#DDE4DC] rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#EEF6EF] flex items-center justify-center text-[#15803D] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#14261C]">
              {t.dashboard.safetyTitle}
            </h2>
          </div>
          <ul className="space-y-3 text-sm sm:text-base text-[#3D5043] leading-relaxed">
            {t.dashboard.safetyPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 pb-3 last:pb-0 border-b last:border-b-0 border-[#EDF1EC]"
              >
                <span className="font-semibold text-[#15803D] tabular-nums shrink-0 mt-0.5">
                  0{idx + 1}.
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 bg-[#EFECE3] border border-[#DDD7C8] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#DDD7C8] flex items-center justify-center text-[#4A3F35] shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#14261C]">
                {t.dashboard.helplineTitle}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4A3F35] leading-relaxed mb-5">
              {t.dashboard.helplineDesc}
            </p>
          </div>
          <div className="space-y-3">
            <a
              href="tel:18001801551"
              className="min-h-[48px] w-full px-4 py-3 rounded-xl bg-[#14261C] hover:bg-[#1E3829] text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors tabular-nums"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>{t.dashboard.helplineNumberLabel}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate("crop-guide")}
              className="min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-white hover:bg-[#F9FAF8] border border-[#D4CEBF] text-[#14261C] font-semibold text-sm transition-colors"
            >
              {t.dashboard.cards.cropGuide.title}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
