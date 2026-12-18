import { useEffect, useRef } from "react";

function CodeTileIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8 text-cyan-200 sm:h-9 sm:w-9" aria-hidden="true">
      <path
        d="M12.5 12L6.5 18L12.5 24M23.5 12L29.5 18L23.5 24M20.5 9.5L15.5 26.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloudTileIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8 text-cyan-200 sm:h-9 sm:w-9" aria-hidden="true">
      <path
        d="M11 26.5H25.5C28.8 26.5 31.5 23.9 31.5 20.6C31.5 17.6 29.2 15.1 26.2 14.8C25.3 10.6 21.6 7.5 17.2 7.5C12.3 7.5 8.3 11.4 8.2 16.3C5.8 17.1 4.2 19.3 4.2 21.8C4.2 24.5 6.4 26.5 9.2 26.5H11Z"
        fill="rgba(56, 189, 248, 0.22)"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M18 22.5V14.5M18 14.5L14.8 17.7M18 14.5L21.2 17.7"
        stroke="#5ffbf1"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VrTileIcon() {
  return (
    <svg viewBox="0 0 48 36" fill="none" className="h-8 w-10 sm:h-9 sm:w-12" aria-hidden="true">
      <defs>
        <linearGradient id="svcVrGrad" x1="6" y1="8" x2="42" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <path
        d="M11 11C16 6 32 6 37 11"
        stroke="#38bdf8"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <rect
        x="6"
        y="11"
        width="36"
        height="17"
        rx="7.5"
        fill="url(#svcVrGrad)"
        stroke="#7dd3fc"
        strokeWidth="1.6"
      />
      <rect
        x="10"
        y="14"
        width="28"
        height="11"
        rx="5"
        fill="#071838"
        stroke="#38bdf8"
        strokeOpacity="0.6"
        strokeWidth="1"
      />
      <path
        d="M14 19.5H34"
        stroke="#5ffbf1"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AiChipTileIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8 text-cyan-200 sm:h-9 sm:w-9" aria-hidden="true">
      <rect
        x="10.5"
        y="10.5"
        width="15"
        height="15"
        rx="3"
        fill="rgba(56, 189, 248, 0.2)"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <rect
        x="14.5"
        y="14.5"
        width="7"
        height="7"
        rx="1.2"
        fill="#5ffbf1"
        fillOpacity="0.85"
      />
      <path
        d="M14 6.5V10.5M18 6.5V10.5M22 6.5V10.5M14 25.5V29.5M18 25.5V29.5M22 25.5V29.5M6.5 14H10.5M6.5 18H10.5M6.5 22H10.5M25.5 14H29.5M25.5 18H29.5M25.5 22H29.5"
        stroke="#38bdf8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Approximate continental cluster ellipses (lonDeg, latDeg, rx, ry) for luminous dotted Earth continents
const CONTINENT_BLOBS = [
  // North America
  [-105, 45, 28, 18],
  [-92, 26, 14, 10],
  // South America
  [-62, -16, 16, 24],
  // Europe
  [16, 51, 20, 12],
  // Africa
  [20, 6, 20, 26],
  // Asia / India / East Asia
  [78, 36, 36, 20],
  [78, 18, 12, 12],
  [112, 28, 18, 14],
  // Australia
  [134, -25, 16, 11],
];

function isLand(lonDeg, latDeg) {
  for (let i = 0; i < CONTINENT_BLOBS.length; i++) {
    const [cx, cy, rx, ry] = CONTINENT_BLOBS[i];
    const dx = (lonDeg - cx) / rx;
    const dy = (latDeg - cy) / ry;
    if (dx * dx + dy * dy <= 1) return true;
  }
  return false;
}

function HolographicGlobeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const size = 260;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 104;

    // Precompute 3D Fibonacci-lattice sphere points
    const points = [];
    const total = 1150;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const rSlice = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rSlice;
      const z = Math.sin(theta) * rSlice;
      const latDeg = (Math.asin(y) * 180) / Math.PI;
      const lonDeg = (Math.atan2(z, x) * 180) / Math.PI;
      const land = isLand(lonDeg, latDeg);
      points.push({ x, y, z, land, bright: land && i % 7 === 0 });
    }

    let rafId = 0;
    let isVisible = true;
    let angle = 0.65;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Sphere deep holographic navy core
      const sphereGrad = ctx.createRadialGradient(
        cx - 26,
        cy - 28,
        14,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, "rgba(28, 124, 240, 0.55)");
      sphereGrad.addColorStop(0.55, "rgba(10, 44, 110, 0.78)");
      sphereGrad.addColorStop(0.88, "rgba(4, 19, 54, 0.92)");
      sphereGrad.addColorStop(1, "rgba(56, 224, 255, 0.65)");

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Subtle latitude wireframe ellipses
      ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 30) {
        const rad = (lat * Math.PI) / 180;
        const yOff = Math.sin(rad) * radius;
        const rx = Math.cos(rad) * radius;
        ctx.beginPath();
        ctx.ellipse(cx, cy + yOff, rx, rx * 0.22, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const tilt = 0.22;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      // Draw rotated 3D points
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ry = p.y * cosT - rz * sinT;
        const fz = p.y * sinT + rz * cosT;

        if (fz < -0.15) continue;

        const px = cx + rx * radius;
        const py = cy - ry * radius;
        const depthAlpha = Math.max(0.08, Math.min(1, (fz + 0.25) / 1.25));

        if (p.land) {
          const dotR = p.bright ? 2.1 : 1.45;
          ctx.fillStyle = p.bright
            ? `rgba(165, 243, 252, ${(depthAlpha * 0.98).toFixed(3)})`
            : `rgba(56, 224, 255, ${(depthAlpha * 0.88).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, dotR, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(37, 132, 248, ${(depthAlpha * 0.28).toFixed(3)})`;
          ctx.fillRect(px, py, 1.1, 1.1);
        }
      }

      // Luminous cyan Fresnel atmosphere rim
      const rimGrad = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.72,
        cx,
        cy,
        radius + 4
      );
      rimGrad.addColorStop(0, "rgba(0, 212, 255, 0)");
      rimGrad.addColorStop(0.75, "rgba(34, 211, 238, 0.22)");
      rimGrad.addColorStop(0.95, "rgba(95, 251, 241, 0.72)");
      rimGrad.addColorStop(1, "rgba(56, 189, 248, 0)");

      ctx.beginPath();
      ctx.arc(cx, cy, radius + 3, 0, Math.PI * 2);
      ctx.fillStyle = rimGrad;
      ctx.fill();
    };

    const tick = () => {
      if (!isVisible) return;
      angle += 0.0045;
      draw();
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    draw();
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReduced) {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Glowing 3D holographic digital Earth globe"
      className="h-full w-full"
    />
  );
}

export default function ServicesGlobeVisual() {
  return (
    <div className="relative mx-auto h-[370px] w-full max-w-[440px] select-none sm:h-[430px] sm:max-w-[490px] lg:h-[470px]">
      {/* Ambient Electric-Blue & Cyan Globe Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] h-[250px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.32)_0%,rgba(29,125,250,0.22)_45%,transparent_72%)] blur-2xl sm:h-[310px] sm:w-[320px]"
      />

      {/* Animated Orbital Rings, Connectivity Nodes & Pedestal Floor Glow */}
      <svg
        viewBox="0 0 480 460"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      >
        <defs>
          <linearGradient id="svcOrbitGrad1" x1="30" y1="200" x2="450" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="svcFloorBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.58" />
            <stop offset="48%" stopColor="#0077ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#020714" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Orbital Ring 1 */}
        <g transform="rotate(-7 240 212)">
          <ellipse
            cx="240"
            cy="212"
            rx="212"
            ry="62"
            stroke="url(#svcOrbitGrad1)"
            strokeWidth="1.4"
          />
          <ellipse
            cx="240"
            cy="212"
            rx="212"
            ry="62"
            stroke="#67e8f9"
            strokeWidth="2.2"
            className="svc-orbit-streak"
          />
          <circle cx="28" cy="212" r="3.5" fill="#67e8f9" />
          <circle cx="28" cy="212" r="7.5" fill="#38bdf8" fillOpacity="0.3" />
          <circle cx="452" cy="212" r="3.2" fill="#a5f3fc" />
          <circle cx="388" cy="256" r="2.5" fill="#5eead4" />
        </g>

        {/* Orbital Ring 2 */}
        <g transform="rotate(10 240 206)">
          <ellipse
            cx="240"
            cy="206"
            rx="178"
            ry="48"
            stroke="#38bdf8"
            strokeOpacity="0.35"
            strokeWidth="1.15"
            strokeDasharray="5 8"
          />
          <circle cx="110" cy="172" r="2.6" fill="#67e8f9" />
          <circle cx="368" cy="240" r="2.6" fill="#38bdf8" />
        </g>

        {/* Vertical Energy Tether from Pedestal Center Into Globe */}
        <line
          x1="240"
          y1="296"
          x2="240"
          y2="378"
          stroke="#5ffbf1"
          strokeWidth="2"
          strokeOpacity="0.85"
        />
        <line
          x1="240"
          y1="296"
          x2="240"
          y2="378"
          stroke="#38bdf8"
          strokeWidth="7"
          strokeOpacity="0.24"
        />

        {/* Floor Ambient Glow Beneath Platform */}
        <ellipse cx="240" cy="396" rx="195" ry="44" fill="url(#svcFloorBloom)" />
        <ellipse
          cx="240"
          cy="394"
          rx="168"
          ry="28"
          stroke="#00d8ff"
          strokeOpacity="0.72"
          strokeWidth="2"
        />
        <ellipse
          cx="240"
          cy="394"
          rx="192"
          ry="34"
          stroke="#1d7dfa"
          strokeOpacity="0.35"
          strokeWidth="1.1"
        />
      </svg>

      {/* Futuristic Circular 3D Platform Beneath Globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[6%] left-1/2 z-10 h-[92px] w-[72%] max-w-[300px] -translate-x-1/2"
      >
        {/* Metallic 3D Cylinder Side */}
        <div className="absolute bottom-[14px] left-1/2 h-[30px] w-[90%] -translate-x-1/2 rounded-b-[100%] border-b border-cyan-400/55 bg-[linear-gradient(90deg,#040e22_0%,#0e2954_22%,#205ca8_50%,#0e274f_78%,#030b1b_100%)] shadow-[0_14px_34px_rgba(0,180,255,0.45)]" />
        {/* Top Glowing Surface Disc */}
        <div className="absolute bottom-[30px] left-1/2 h-[34px] w-[90%] -translate-x-1/2 rounded-[100%] border border-cyan-300/80 bg-[radial-gradient(ellipse_at_center,#5ffbf1_0%,#0099ff_36%,#082047_74%,#04122b_100%)] shadow-[0_0_30px_rgba(0,225,255,0.68),inset_0_0_16px_rgba(165,243,252,0.85)]" />
        {/* Inner Concentric Neon Ring */}
        <div className="absolute bottom-[35px] left-1/2 h-[24px] w-[68%] -translate-x-1/2 rounded-[100%] border-2 border-cyan-200/90 shadow-[0_0_18px_rgba(103,232,249,0.95)]" />
      </div>

      {/* Central Large Glowing 3D Rotating Digital Globe */}
      <div className="pointer-events-none absolute left-1/2 top-[43%] z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="svc-globe-float relative h-[205px] w-[205px] sm:h-[245px] sm:w-[245px] lg:h-[260px] lg:w-[260px]">
          <HolographicGlobeCanvas />
        </div>
      </div>

      {/* Four Floating Tech Glass Tiles (Coding, Cloud, VR, AI Chip) */}
      {/* Top-Left: Coding </> */}
      <div className="svc-tile-float-a absolute left-[2%] top-[10%] z-30 sm:left-[3%]">
        <div className="svc-globe-tile flex h-[66px] w-[72px] items-center justify-center rounded-2xl sm:h-[76px] sm:w-[86px]">
          <CodeTileIcon />
        </div>
      </div>

      {/* Top-Right: Cloud Connectivity */}
      <div className="svc-tile-float-b absolute right-[2%] top-[14%] z-30 sm:right-[4%]">
        <div className="svc-globe-tile flex h-[64px] w-[68px] items-center justify-center rounded-2xl sm:h-[74px] sm:w-[78px]">
          <CloudTileIcon />
        </div>
      </div>

      {/* Bottom-Left: VR Headset */}
      <div className="svc-tile-float-c absolute bottom-[24%] left-[1%] z-30 sm:left-[2%]">
        <div className="svc-globe-tile flex h-[68px] w-[82px] items-center justify-center rounded-2xl sm:h-[78px] sm:w-[96px]">
          <VrTileIcon />
        </div>
      </div>

      {/* Bottom-Right: AI Chip */}
      <div className="svc-tile-float-d absolute bottom-[22%] right-[2%] z-30 sm:right-[3%]">
        <div className="svc-globe-tile flex h-[66px] w-[74px] items-center justify-center rounded-2xl sm:h-[76px] sm:w-[86px]">
          <AiChipTileIcon />
        </div>
      </div>
    </div>
  );
}
