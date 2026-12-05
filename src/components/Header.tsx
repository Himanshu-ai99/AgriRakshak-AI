import { Languages } from "lucide-react";
import type { Language, ViewId } from "../types";
import type { UIStrings } from "../data/translations";
import { BrandLogo } from "./BrandLogo";

interface HeaderProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: UIStrings;
}

export function Header({
  activeView,
  onNavigate,
  language,
  onLanguageChange,
  t,
}: HeaderProps) {
  const navItems: { id: ViewId; label: string }[] = [
    { id: "dashboard", label: t.nav.dashboard },
    { id: "crop-scanner", label: t.nav.cropScanner },
    { id: "pesticide-scanner", label: t.nav.labelScanner },
    { id: "farmer-chat", label: t.nav.farmerChat },
    { id: "crop-guide", label: t.nav.cropGuide },
  ];

  return (
    <header className="sticky top-0 z-30 h-14 md:h-16 bg-white/95 backdrop-blur-md border-b border-[#DDE4DC]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onNavigate("dashboard")}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] rounded-lg"
        >
          <BrandLogo className="w-8 h-8 md:w-9 md:h-9 shrink-0" />
          <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[#14261C] whitespace-nowrap shrink-0">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label={language === "hi" ? "मुख्य मेनू" : "Primary"}
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A5D50]"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] ${
                  isActive
                    ? "border-[#15803D] text-[#14261C] font-semibold"
                    : "border-transparent hover:text-[#14261C] hover:border-[#DDE4DC]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Visible Hindi / English Language Switch */}
        <div
          role="group"
          aria-label={language === "hi" ? "भाषा चुनें" : "Language switch"}
          className="flex items-center gap-1 p-1 bg-[#EFF3ED] border border-[#CFD8CE] rounded-xl shrink-0"
        >
          <Languages className="w-4 h-4 text-[#15803D] ml-1.5 hidden sm:block shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onLanguageChange("en")}
            aria-pressed={language === "en"}
            className={`min-h-[36px] px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              language === "en"
                ? "bg-[#15803D] text-white shadow-xs"
                : "text-[#3D5244] hover:text-[#14261C]"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange("hi")}
            aria-pressed={language === "hi"}
            className={`min-h-[36px] px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              language === "hi"
                ? "bg-[#15803D] text-white shadow-xs"
                : "text-[#3D5244] hover:text-[#14261C]"
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>
    </header>
  );
}
