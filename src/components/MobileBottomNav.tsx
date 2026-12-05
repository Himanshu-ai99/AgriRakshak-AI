import { BookOpenCheck, Home, MessageSquareText, ScanLine, ShieldAlert } from "lucide-react";
import type { ViewId } from "../types";
import type { UIStrings } from "../data/translations";

interface MobileBottomNavProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  t: UIStrings;
}

export function MobileBottomNav({ activeView, onNavigate, t }: MobileBottomNavProps) {
  const tabs: { id: ViewId; label: string; icon: typeof Home }[] = [
    { id: "dashboard", label: t.mobileNav.home, icon: Home },
    { id: "crop-scanner", label: t.mobileNav.scan, icon: ScanLine },
    { id: "pesticide-scanner", label: t.mobileNav.label, icon: ShieldAlert },
    { id: "farmer-chat", label: t.mobileNav.chat, icon: MessageSquareText },
    { id: "crop-guide", label: t.mobileNav.guide, icon: BookOpenCheck },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#DDE4DC]"
    >
      <div className="grid grid-cols-5 h-full">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors ${
                isActive ? "text-[#15803D]" : "text-[#54685B] hover:text-[#14261C]"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.4 : 1.9} />
              <span
                className={`text-[11px] leading-tight mt-0.5 truncate max-w-full whitespace-nowrap ${
                  isActive ? "font-bold" : "font-medium"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
