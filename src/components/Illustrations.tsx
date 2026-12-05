export function LeafScanIllustration({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="14" y="14" width="92" height="92" rx="20" fill="#EDF5ED" stroke="#C8DFC9" strokeWidth="1.5" />
      {/* Camera Viewfinder Corners */}
      <path d="M28 40V32C28 29.8 29.8 28 32 28H40" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M80 28H88C90.2 28 92 29.8 92 32V40" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M28 80V88C28 90.2 29.8 92 32 92H40" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M80 92H88C90.2 92 92 90.2 92 88V80" stroke="#15803D" strokeWidth="2.8" strokeLinecap="round" />
      {/* Leaf Graphic */}
      <path
        d="M78 40C60 40 46 52 44 68C43.5 72 44.5 75.5 46.5 78C50 79.5 54 80 58 79.3C73 76.8 81.5 62 80 43.2C79.8 41.2 79 40 78 40Z"
        fill="#22C55E"
        fillOpacity="0.22"
        stroke="#15803D"
        strokeWidth="2.4"
      />
      <path d="M44 82C51 71 61 61 73 52" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M56 67L65 65M61 60L69 58" stroke="#15803D" strokeWidth="1.8" strokeLinecap="round" />
      {/* Focus Line */}
      <line x1="30" y1="60" x2="90" y2="60" stroke="#16A34A" strokeWidth="1.5" strokeDasharray="4 4" />
    </svg>
  );
}

export function LabelScanIllustration({ className = "w-24 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="14" y="14" width="92" height="92" rx="20" fill="#FCF6EA" stroke="#EBD8B7" strokeWidth="1.5" />
      {/* Bottle Silhouette */}
      <rect x="47" y="25" width="26" height="9" rx="3" fill="#D6C4A4" />
      <path
        d="M44 38C44 35.8 45.8 34 48 34H72C74.2 34 76 35.8 76 38L81 48V89C81 91.8 78.8 94 76 94H44C41.2 94 39 91.8 39 89V48L44 38Z"
        fill="#FFFFFF"
        stroke="#9A5B13"
        strokeWidth="2.2"
      />
      {/* Printed Label Box */}
      <rect x="44" y="51" width="32" height="32" rx="4" fill="#FEF9EE" stroke="#E5C896" strokeWidth="1.5" />
      <line x1="49" y1="58" x2="71" y2="58" stroke="#4A3F35" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="49" y1="64" x2="67" y2="64" stroke="#8C7B6B" strokeWidth="1.8" strokeLinecap="round" />
      {/* Toxicity Diamond */}
      <path d="M60 69L66 75L60 81L54 75L60 69Z" fill="#F59E0B" />
    </svg>
  );
}

export function ReportEmptyIllustration({ className = "w-28 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="18" y="10" width="104" height="92" rx="14" fill="#F8FAF6" stroke="#D5E1D4" strokeWidth="1.5" />
      <rect x="30" y="24" width="44" height="8" rx="4" fill="#15803D" fillOpacity="0.2" />
      <rect x="30" y="38" width="80" height="5" rx="2.5" fill="#DCE6DB" />
      <rect x="30" y="48" width="66" height="5" rx="2.5" fill="#DCE6DB" />
      <rect x="30" y="64" width="36" height="24" rx="6" fill="#EEF6EF" stroke="#CFE0D1" />
      <rect x="74" y="64" width="36" height="24" rx="6" fill="#FEF9EE" stroke="#F0DEC0" />
      <circle cx="48" cy="76" r="5" fill="#15803D" fillOpacity="0.4" />
      <path d="M92 71L97 80H87L92 71Z" fill="#D97706" fillOpacity="0.55" />
    </svg>
  );
}

export function FarmerChatCardIllustration({ language = "en" }: { language?: "en" | "hi" }) {
  const userBubble =
    language === "hi"
      ? "“गेहूं के पत्ते पीले क्यों हो रहे हैं?”"
      : "“Why are wheat leaves turning yellow?”";
  const replyBubble =
    language === "hi"
      ? "“खेत से फालतू पानी निकालें और सुबह पत्ते जांचें।”"
      : "“Check field drainage & inspect leaves in morning light.”";

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0F3D24] via-[#14532D] to-[#1C6B3B] p-5 flex flex-col justify-between relative overflow-hidden">
      <svg
        viewBox="0 0 240 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        aria-hidden="true"
      >
        <circle cx="200" cy="24" r="64" stroke="#86EFAC" strokeWidth="1.2" />
        <circle cx="200" cy="24" r="42" stroke="#86EFAC" strokeWidth="1" />
        <path d="M-10 140C40 105 95 120 155 85" stroke="#86EFAC" strokeWidth="1.2" />
      </svg>

      <div className="relative flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-white">
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <span className="text-xs font-semibold text-[#BBF7D0]">
          {language === "hi" ? "हिंदी · English" : "English · हिंदी"}
        </span>
      </div>

      <div className="relative space-y-2.5">
        <div className="bg-white/95 rounded-xl px-3.5 py-2 text-xs text-[#14261C] font-medium max-w-[92%] shadow-xs">
          {userBubble}
        </div>
        <div className="bg-[#22C55E]/25 border border-[#86EFAC]/40 text-white rounded-xl px-3.5 py-2 text-xs ml-auto max-w-[90%]">
          {replyBubble}
        </div>
      </div>
    </div>
  );
}
