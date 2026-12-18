export function ChevronDownIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 6.25L8 10.25L12 6.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.167 10h11.666M10.833 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M5.2 3.45a.7.7 0 0 1 1.06-.6l6.7 4.55a.7.7 0 0 1 0 1.16l-6.7 4.55a.7.7 0 0 1-1.06-.58V3.45Z" />
    </svg>
  );
}

export function MenuIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon({ className = "w-6 h-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Compact Service Highlight Icons (Left Column) */
export function CodeHighlightIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.5 8.5L3.75 12L7.5 15.5M16.5 8.5L20.25 12L16.5 15.5M13.5 6.5L10.5 17.5"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VrHighlightIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.75"
        y="7.5"
        width="18.5"
        height="9.5"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M9.5 17c.65-1.5 1.45-2.1 2.5-2.1s1.85.6 2.5 2.1M6.75 7.5V6.25a5.25 5.25 0 0 1 10.5 0V7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="8" cy="12" r="1.35" fill="currentColor" opacity="0.85" />
      <circle cx="16" cy="12" r="1.35" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export function ArHighlightIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M12 7.25L16.5 9.85V14.9L12 17.5L7.5 14.9V9.85L12 7.25Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 9.85L12 12.4L16.5 9.85M12 12.4V17.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function IotHighlightIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="6.5" cy="17.5" r="1.8" fill="currentColor" />
      <path
        d="M5.5 12.25a6.25 6.25 0 0 1 6.25 6.25M5.5 7.5a11 11 0 0 1 11 11"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      <circle cx="16.8" cy="7.2" r="1.4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ConsultingHighlightIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 11.5L7.2 7.8a2.4 2.4 0 0 1 3.4 0l1.4 1.4 1.7-1.7a2.3 2.3 0 0 1 3.25 0l3.55 3.55-3.4 3.4-1.65-1.65-3.65 3.65a2.1 2.1 0 0 1-2.95 0L3.5 11.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 13.5l2 2M11.8 11.2l2 2"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Rich 3D Holographic Floating Card Illustrations (Right Visual) */
export function LaptopCodeVisual({ className = "w-16 h-14" }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="laptopScreenGrad" x1="18" y1="10" x2="72" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e4fd8" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#0f2c78" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0b1d4d" />
        </linearGradient>
        <linearGradient id="laptopBezelGrad" x1="16" y1="8" x2="78" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="laptopBaseGrad" x1="10" y1="50" x2="86" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="45%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      {/* Ambient glow */}
      <ellipse cx="48" cy="58" rx="34" ry="9" fill="#00b4ff" fillOpacity="0.24" />
      {/* Screen lid */}
      <path
        d="M21 12.5C21 10.6 22.5 9 24.4 9H71.6C73.5 9 75 10.6 75 12.5V48H21V12.5Z"
        fill="url(#laptopScreenGrad)"
        stroke="url(#laptopBezelGrad)"
        strokeWidth="1.8"
      />
      {/* Inner glow border */}
      <rect x="25" y="13" width="46" height="31" rx="2.5" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1" />
      {/* Code symbol </> */}
      <path
        d="M41.5 23.5L35.5 28.5L41.5 33.5M54.5 23.5L60.5 28.5L54.5 33.5M50 21.5L46 35.5"
        stroke="#5eead4"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Base keyboard deck */}
      <path
        d="M21 48H75L85 58.5C86.2 59.8 85.3 62 83.5 62H12.5C10.7 62 9.8 59.8 11 58.5L21 48Z"
        fill="url(#laptopBaseGrad)"
        fillOpacity="0.88"
        stroke="#7dd3fc"
        strokeWidth="1.3"
      />
      {/* Trackpad */}
      <path d="M41 56H55L57 59.5H39L41 56Z" fill="#0f2557" fillOpacity="0.7" />
    </svg>
  );
}

export function VrHeadsetVisual({ className = "w-16 h-14" }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="vrVisorGrad" x1="16" y1="22" x2="78" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="45%" stopColor="#3b4cca" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id="vrGlassSheen" x1="20" y1="26" x2="64" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#6366f1" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <ellipse cx="48" cy="58" rx="32" ry="8" fill="#38bdf8" fillOpacity="0.22" />
      {/* Rear head strap */}
      <path
        d="M52 24C68 18 84 24 84 36C84 46 72 51 60 49"
        stroke="#60a5fa"
        strokeWidth="5.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M36 22C46 13 65 13 74 24"
        stroke="#38bdf8"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Main VR visor body */}
      <rect
        x="14"
        y="24"
        width="54"
        height="29"
        rx="13"
        fill="url(#vrVisorGrad)"
        stroke="#7dd3fc"
        strokeWidth="1.8"
      />
      {/* Front glass faceplate */}
      <rect
        x="18"
        y="28"
        width="44"
        height="21"
        rx="9.5"
        fill="url(#vrGlassSheen)"
        stroke="#bae6fd"
        strokeOpacity="0.65"
        strokeWidth="1.1"
      />
      {/* Nose bridge notch */}
      <path
        d="M35 53C36.8 48.8 39 47.2 41 47.2C43 47.2 45.2 48.8 47 53"
        fill="#061229"
        stroke="#60a5fa"
        strokeWidth="1.4"
      />
      {/* Glowing neon cyan light strip */}
      <path
        d="M25 36.5H53"
        stroke="#5ffbf1"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.92"
      />
      <circle cx="29" cy="42" r="1.8" fill="#a5f3fc" />
    </svg>
  );
}

export function ArCubeVisual({ className = "w-16 h-14" }) {
  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <ellipse cx="48" cy="58" rx="28" ry="7" fill="#00e5ff" fillOpacity="0.18" />
      {/* AR scan brackets */}
      <path
        d="M22 23V15.5C22 14.1 23.1 13 24.5 13H32M64 13H71.5C72.9 13 74 14.1 74 15.5V23M74 49V56.5C74 57.9 72.9 59 71.5 59H64M32 59H24.5C23.1 59 22 57.9 22 56.5V49"
        stroke="#38bdf8"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* 3D Isometric glowing cube */}
      <path
        d="M48 19L64 28.2V46.6L48 55.8L32 46.6V28.2L48 19Z"
        fill="#0ea5e9"
        fillOpacity="0.18"
        stroke="#5eead4"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 28.2L48 37.4L64 28.2M48 37.4V55.8"
        stroke="#38bdf8"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Inner core wireframe */}
      <path
        d="M48 26.5L56.5 31.4V41.2L48 46.1L39.5 41.2V31.4L48 26.5Z"
        stroke="#a5f3fc"
        strokeOpacity="0.7"
        strokeWidth="1.1"
      />
      {/* Glowing vertices */}
      <circle cx="48" cy="19" r="2.3" fill="#67e8f9" />
      <circle cx="64" cy="28.2" r="2.1" fill="#67e8f9" />
      <circle cx="32" cy="28.2" r="2.1" fill="#67e8f9" />
      <circle cx="48" cy="37.4" r="2.5" fill="#ffffff" />
      <circle cx="27" cy="37" r="1.3" fill="#38bdf8" opacity="0.8" />
      <circle cx="69" cy="39" r="1.3" fill="#38bdf8" opacity="0.8" />
    </svg>
  );
}

export function IotNetworkVisual({ className = "w-16 h-14" }) {
  const nodes = [
    [48, 12],
    [69, 19],
    [75, 37],
    [67, 54],
    [48, 60],
    [29, 54],
    [21, 37],
    [27, 19],
  ];

  return (
    <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
      <circle cx="48" cy="36" r="22" stroke="#38bdf8" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="3 3" />
      {nodes.map(([nx, ny], idx) => (
        <g key={idx}>
          <line
            x1="48"
            y1="36"
            x2={nx}
            y2={ny}
            stroke="#38bdf8"
            strokeOpacity="0.75"
            strokeWidth="1.6"
          />
          <circle cx={nx} cy={ny} r="4.2" fill="#082449" stroke="#5eead4" strokeWidth="1.8" />
          <circle cx={nx} cy={ny} r="1.6" fill="#a5f3fc" />
        </g>
      ))}
      {/* Central IoT hub */}
      <circle cx="48" cy="36" r="10.5" fill="#0c2d63" stroke="#38bdf8" strokeWidth="2.1" />
      <circle cx="48" cy="36" r="5" fill="#5eead4" />
    </svg>
  );
}
