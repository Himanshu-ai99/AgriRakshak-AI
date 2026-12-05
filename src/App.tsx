import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { Dashboard } from "./components/Dashboard";
import { CropScanner } from "./components/CropScanner";
import { PesticideScanner } from "./components/PesticideScanner";
import { FarmerChat } from "./components/FarmerChat";
import { CropGuide } from "./components/CropGuide";
import { TRANSLATIONS } from "./data/translations";
import type { Language, ViewId } from "./types";

const STORAGE_KEY = "agrirakshak_language";

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });
  const [activeView, setActiveView] = useState<ViewId>("dashboard");

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [language]);

  function handleNavigate(view: ViewId) {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7F2] text-[#14261C]">
      <Header
        activeView={activeView}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={setLanguage}
        t={t}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 pb-24 md:py-9">
        {activeView === "dashboard" && (
          <Dashboard language={language} onNavigate={handleNavigate} t={t} />
        )}
        {activeView === "crop-scanner" && (
          <CropScanner language={language} t={t} onBack={() => handleNavigate("dashboard")} />
        )}
        {activeView === "pesticide-scanner" && (
          <PesticideScanner
            language={language}
            t={t}
            onBack={() => handleNavigate("dashboard")}
          />
        )}
        {activeView === "farmer-chat" && (
          <FarmerChat language={language} t={t} onBack={() => handleNavigate("dashboard")} />
        )}
        {activeView === "crop-guide" && (
          <CropGuide language={language} t={t} onBack={() => handleNavigate("dashboard")} />
        )}
      </main>

      <footer className="border-t border-[#DDE4DC] bg-white pb-20 md:pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#54685B]">
          <p className="max-w-3xl leading-relaxed">{t.footer.disclaimer}</p>
          <p className="font-semibold text-[#14261C] whitespace-nowrap shrink-0">
            {t.footer.region}
          </p>
        </div>
      </footer>

      <MobileBottomNav activeView={activeView} onNavigate={handleNavigate} t={t} />
    </div>
  );
}
