import { useEffect, useRef } from "react";
import logo from "../../assets/sarvagyaLogo.png";
import {
  ArCubeVisual,
  IotNetworkVisual,
  LaptopCodeVisual,
  VrHeadsetVisual,
} from "./HeroIcons";

const FLOATING_CARDS = [
  {
    id: "software",
    lines: ["Software", "Solutions"],
    Visual: LaptopCodeVisual,
    positionClass: "left-0 top-[4%] sm:left-[2%] sm:top-[6%]",
    enterClass: "hero-card-enter-tl",
    floatClass: "hero-card-float-a",
    sparkPosition: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
  },
  {
    id: "vr",
    lines: ["VR", "Experiences"],
    Visual: VrHeadsetVisual,
    positionClass: "right-0 top-[3%] sm:right-[1%] sm:top-[5%]",
    enterClass: "hero-card-enter-tr",
    floatClass: "hero-card-float-b",
    sparkPosition: "-top-1 right-3",
  },
  {
    id: "ar",
    lines: ["AR", "Innovations"],
    Visual: ArCubeVisual,
    positionClass: "left-0 bottom-[22%] sm:left-[3%] sm:bottom-[23%]",
    enterClass: "hero-card-enter-bl",
    floatClass: "hero-card-float-c",
    sparkPosition: "-top-1 left-4",
  },
  {
    id: "iot",
    lines: ["IoT", "Solutions"],
    Visual: IotNetworkVisual,
    positionClass: "right-0 bottom-[19%] sm:right-[2%] sm:bottom-[20%]",
    enterClass: "hero-card-enter-br",
    floatClass: "hero-card-float-d",
    sparkPosition: "-top-1 right-5",
  },
];

const BEAM_BARS = [
  { left: "26%", height: "130px", opacity: 0.35, width: "1px" },
  { left: "31%", height: "180px", opacity: 0.55, width: "1.5px" },
  { left: "36%", height: "155px", opacity: 0.4, width: "1px" },
  { left: "41%", height: "215px", opacity: 0.7, width: "2px" },
  { left: "46%", height: "190px", opacity: 0.5, width: "1px" },
  { left: "50%", height: "235px", opacity: 0.85, width: "2px" },
  { left: "54%", height: "195px", opacity: 0.5, width: "1px" },
  { left: "59%", height: "215px", opacity: 0.7, width: "2px" },
  { left: "64%", height: "165px", opacity: 0.45, width: "1px" },
  { left: "69%", height: "185px", opacity: 0.55, width: "1.5px" },
  { left: "74%", height: "135px", opacity: 0.35, width: "1px" },
];

export default function HeroVisual() {
  const containerRef = useRef(null);
  const tiltRef = useRef(null);
  const logoParallaxRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const tiltLayer = tiltRef.current;
    const logoLayer = logoParallaxRef.current;
    if (!container || !tiltLayer || !logoLayer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      tiltLayer.style.transform = `perspective(1200px) rotateY(${currentX * 6.5
        }deg) rotateX(${-currentY * 5.5}deg)`;
      logoLayer.style.transform = `translate3d(${currentX * 12}px, ${currentY * 9
        }px, 24px)`;

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (e) => {
      if (window.innerWidth < 768) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    rafId = window.requestAnimationFrame(animate);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-visual-enter relative mx-auto w-full max-w-[610px] select-none"
    >
      <div
        ref={tiltRef}
        className="relative h-[430px] w-full sm:h-[520px] lg:h-[560px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Ambient Holographic Core Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] h-[300px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,210,255,0.26)_0%,rgba(25,92,215,0.18)_45%,transparent_72%)] blur-2xl sm:h-[380px] sm:w-[400px]"
        />

        {/* Subtle Perspective Cyber Grid & Sweeping Holographic Rings */}
        <svg
          viewBox="0 0 620 560"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="orbitCyan" x1="40" y1="240" x2="580" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#0ea5e9" stopOpacity="0.22" />
              <stop offset="70%" stopColor="#2dd4bf" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="orbitBlue" x1="80" y1="310" x2="540" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id="pedestalFloorGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.55" />
              <stop offset="42%" stopColor="#0077ff" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#001a4d" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle digital background grid */}
          <g opacity="0.14" stroke="#38bdf8" strokeWidth="0.7">
            <line x1="90" y1="455" x2="530" y2="455" />
            <line x1="60" y1="485" x2="560" y2="485" />
            <line x1="30" y1="518" x2="590" y2="518" />
            <line x1="310" y1="435" x2="310" y2="545" />
            <line x1="245" y1="440" x2="175" y2="545" />
            <line x1="375" y1="440" x2="445" y2="545" />
            <line x1="185" y1="445" x2="70" y2="545" />
            <line x1="435" y1="445" x2="550" y2="545" />
          </g>

          {/* Sweeping tilted orbital ring 1 */}
          <g transform="rotate(-7 310 268)">
            <ellipse
              cx="310"
              cy="268"
              rx="268"
              ry="74"
              stroke="url(#orbitCyan)"
              strokeWidth="1.5"
            />
            <ellipse
              cx="310"
              cy="268"
              rx="268"
              ry="74"
              stroke="#67e8f9"
              strokeWidth="2.2"
              className="hero-energy-line"
            />
            {/* Glowing orbital photon nodes */}
            <circle cx="42" cy="268" r="3.8" fill="#67e8f9" />
            <circle cx="42" cy="268" r="8" fill="#38bdf8" fillOpacity="0.35" />
            <circle cx="578" cy="268" r="3.4" fill="#67e8f9" />
            <circle cx="545" cy="304" r="2.6" fill="#a5f3fc" />
            <circle cx="96" cy="224" r="2.6" fill="#a5f3fc" />
          </g>

          {/* Sweeping tilted orbital ring 2 */}
          <g transform="rotate(8 310 256)">
            <ellipse
              cx="310"
              cy="256"
              rx="224"
              ry="58"
              stroke="url(#orbitBlue)"
              strokeWidth="1.15"
              strokeDasharray="6 8"
            />
            <circle cx="468" cy="215" r="2.5" fill="#5eead4" />
            <circle cx="152" cy="297" r="2.5" fill="#38bdf8" />
          </g>

          {/* Rotating subtle holographic tech ring behind central logo */}
          <g transform="translate(310 245)">
            <g className="hero-ring-spin">
              <circle
                r="138"
                stroke="#38bdf8"
                strokeOpacity="0.16"
                strokeWidth="1"
                strokeDasharray="18 14 4 14"
              />
            </g>
            <g className="hero-ring-spin-reverse">
              <circle
                r="112"
                stroke="#2dd4bf"
                strokeOpacity="0.18"
                strokeWidth="1.2"
                strokeDasharray="36 24"
              />
            </g>
          </g>

          {/* Floor ambient bloom beneath 3D pedestal */}
          <ellipse cx="310" cy="480" rx="245" ry="52" fill="url(#pedestalFloorGlow)" />

          {/* Outer glowing cyan floor rings */}
          <ellipse
            cx="310"
            cy="478"
            rx="212"
            ry="34"
            stroke="#00d8ff"
            strokeOpacity="0.72"
            strokeWidth="2.2"
          />
          <ellipse
            cx="310"
            cy="478"
            rx="236"
            ry="40"
            stroke="#1d7dfa"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <circle cx="101" cy="474" r="3" fill="#67e8f9" />
          <circle cx="519" cy="474" r="3" fill="#67e8f9" />
        </svg>

        {/* 3D Cylindrical Holographic Pedestal & Vertical Light Beams */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6%] left-1/2 h-[220px] w-[72%] max-w-[390px] -translate-x-1/2 sm:bottom-[7%]"
        >
          {/* Vertical Holographic Light Curtain */}
          <div className="hero-beam-pulse absolute bottom-[44px] left-1/2 h-[185px] w-[76%] -translate-x-1/2 bg-gradient-to-t from-cyan-400/35 via-blue-500/12 to-transparent blur-[2px]" />

          {/* Fine Vertical Holographic Laser Rays */}
          {BEAM_BARS.map((beam, idx) => (
            <span
              key={idx}
              style={{
                left: beam.left,
                height: beam.height,
                width: beam.width,
                opacity: beam.opacity,
              }}
              className="absolute bottom-[46px] bg-gradient-to-t from-cyan-300 via-sky-400/50 to-transparent"
            />
          ))}

          {/* Pedestal Metallic Side Wall */}
          <div className="absolute bottom-[18px] left-1/2 h-[34px] w-[86%] -translate-x-1/2 rounded-b-[100%] bg-[linear-gradient(90deg,#051024_0%,#0f2952_22%,#1f579e_50%,#0e274f_78%,#040d1e_100%)] shadow-[0_14px_35px_rgba(0,180,255,0.42)] border-b border-cyan-400/50" />

          {/* Pedestal Top Surface Disc */}
          <div className="absolute bottom-[36px] left-1/2 h-[38px] w-[86%] -translate-x-1/2 rounded-[100%] border border-cyan-300/75 bg-[radial-gradient(ellipse_at_center,#4df3ff_0%,#0099ff_38%,#09224a_74%,#06152f_100%)] shadow-[0_0_32px_rgba(0,225,255,0.65),inset_0_0_16px_rgba(165,243,252,0.8)]" />

          {/* Inner Concentric Neon Ring on Pedestal */}
          <div className="absolute bottom-[42px] left-1/2 h-[26px] w-[66%] -translate-x-1/2 rounded-[100%] border-2 border-cyan-200/90 shadow-[0_0_20px_rgba(103,232,249,0.95)]" />
        </div>

        {/* Central Floating Sarvagya Institute Logo (Original Colors & Proportions Intact) */}
        <div
          ref={logoParallaxRef}
          className="pointer-events-none absolute left-1/2 top-[41%] z-20 -translate-x-1/2 -translate-y-1/2 sm:top-[42%]"
        >
          <div className="hero-logo-float relative flex items-center justify-center">
            <img
              src={logo}
              alt="Sarvagya Institute futuristic holographic emblem"
              className="h-auto w-[142px] object-contain drop-shadow-[0_14px_28px_rgba(2,12,32,0.75)] [filter:drop-shadow(0_0_26px_rgba(0,210,255,0.38))] sm:w-[225px] lg:w-[255px] xl:w-[275px]"
            />
          </div>
        </div>

        {/* Four Floating 3D Glassmorphism Service Cards */}
        {FLOATING_CARDS.map((card) => {
          const CardVisual = card.Visual;
          return (
            <div
              key={card.id}
              className={`absolute z-30 ${card.positionClass} ${card.enterClass}`}
            >
              <div
                className={`hero-glass-card ${card.floatClass} group relative flex w-[102px] flex-col items-center rounded-2xl px-2 py-2.5 text-center sm:w-[138px] sm:rounded-[20px] sm:px-3.5 sm:py-4`}
              >
                {/* Specular corner highlight dot */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${card.sparkPosition} h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_12px_3px_rgba(103,232,249,0.9)]`}
                />

                {/* Card 3D Illustration */}
                <div className="flex h-12 items-center justify-center transition-transform duration-300 group-hover:scale-105 sm:h-16">
                  <CardVisual className="h-12 w-14 sm:h-16 sm:w-[76px]" />
                </div>

                {/* Card Label */}
                <div className="mt-1.5 text-[11px] font-semibold leading-tight tracking-wide text-white sm:mt-2 sm:text-[13px]">
                  {card.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
