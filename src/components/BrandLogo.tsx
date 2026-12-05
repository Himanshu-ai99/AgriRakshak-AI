export function BrandLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shieldOuter" x1="8" y1="4" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
        <linearGradient id="shieldInner" x1="12" y1="8" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#0F3D24" />
        </linearGradient>
        <linearGradient id="leafFill" x1="15" y1="13" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#BBF7D0" />
        </linearGradient>
      </defs>

      {/* Outer Protective Shield */}
      <path
        d="M22 3.5L7 9.6V20.8C7 30.3 13.4 38.4 22 40.8C30.6 38.4 37 30.3 37 20.8V9.6L22 3.5Z"
        fill="url(#shieldOuter)"
      />
      {/* Inner Facet */}
      <path
        d="M22 6.4L9.8 11.4V20.8C9.8 28.6 15 35.4 22 37.6C29 35.4 34.2 28.6 34.2 20.8V11.4L22 6.4Z"
        fill="url(#shieldInner)"
      />
      {/* Subtle Top Shield Rim Highlight */}
      <path
        d="M22 6.4L9.8 11.4V20.8C9.8 24.4 10.9 27.8 12.8 30.6C16.2 21.8 22.8 15.3 34.2 13.8V11.4L22 6.4Z"
        fill="#FFFFFF"
        fillOpacity="0.08"
      />
      {/* Botanical Leaf */}
      <path
        d="M29.8 14.2C22.4 14.2 16.2 19.1 15.1 26.2C14.9 27.7 15.2 29.1 15.9 30.2C17.2 30.8 18.8 31 20.5 30.7C27.1 29.7 31.3 23.5 30.8 15.6C30.7 14.8 30.3 14.2 29.8 14.2Z"
        fill="url(#leafFill)"
      />
      {/* Leaf Central Vein & Lateral Veins */}
      <path
        d="M15.4 31.2C18.2 26.8 22.1 22.6 27.1 18.9"
        stroke="#14532D"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M20.4 25.4L24.2 24.7M23.1 22.4L26.3 21.7"
        stroke="#15803D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Harvest Gold Accent Seed Dot */}
      <circle cx="22" cy="10.4" r="1.4" fill="#FDE047" />
    </svg>
  );
}
