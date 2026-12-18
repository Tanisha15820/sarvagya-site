import { useEffect, useState } from "react";
import logo from "../../assets/sarvagyaLogo.png";
import DigitalWaveCanvas from "./DigitalWaveCanvas";
import {
  ArHighlightIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  CodeHighlightIcon,
  ConsultingHighlightIcon,
  IotHighlightIcon,
  PlayIcon,
  VrHighlightIcon,
} from "./HeroIcons";
import "./HeroSection.css";
import HeroVisual from "./HeroVisual";
import Navbar from "./Navbar";

const SERVICE_HIGHLIGHTS = [
  {
    lines: ["Software", "Development"],
    Icon: CodeHighlightIcon,
  },
  {
    lines: ["VR Models", "& Experiences"],
    Icon: VrHighlightIcon,
  },
  {
    lines: ["AR Solutions"],
    Icon: ArHighlightIcon,
  },
  {
    lines: ["IoT Solutions"],
    Icon: IotHighlightIcon,
  },
  {
    lines: ["IT Consulting", "& More"],
    Icon: ConsultingHighlightIcon,
  },
];

export default function HeroSection() {
  const [storyOpen, setStoryOpen] = useState(false);

  useEffect(() => {
    if (!storyOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setStoryOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [storyOpen]);

  const scrollToTarget = (e, selector) => {
    if (e) e.preventDefault();
    if (selector === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(selector) || document.getElementById("expertise");
    if (target) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="home"
      aria-label="Sarvagya Institute Hero"
      className="sarvagya-hero relative min-h-screen w-full overflow-x-clip overflow-y-hidden bg-[#030815] text-white"
    >
      {/* Layered Deep-Space Navy & Neon Cyan Atmospheric Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_65%_at_76%_42%,rgba(13,82,190,0.28)_0%,rgba(6,24,62,0.22)_46%,rgba(3,8,21,0.98)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/4 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(29,112,242,0.12)_0%,transparent_70%)] blur-3xl"
      />

      {/* Animated Background Particles & Bottom 3D Dotted Digital Wave */}
      <DigitalWaveCanvas />

      {/* Top Glass Navigation */}
      <Navbar onNavigate={scrollToTarget} />

      {/* Main Two-Column Hero Content */}
      <div className="relative z-20 mx-auto flex max-w-7xl flex-col justify-center px-4 pb-24 pt-8 sm:px-6 sm:pt-10 lg:min-h-[calc(100vh-80px)] lg:px-10 lg:pb-28 lg:pt-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column */}
          <div className="mx-auto max-w-2xl lg:col-span-6 lg:mx-0 lg:max-w-none">
            {/* Pill Badge */}
            <div
              style={{ animationDelay: "0.08s" }}
              className="hero-fade-up inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-[#0b1d39]/80 px-4 py-1.5 shadow-[0_0_24px_rgba(0,212,255,0.15),inset_0_1px_1px_rgba(165,243,252,0.2)] backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#3bf6ff] shadow-[0_0_12px_3px_rgba(59,246,255,0.85)]" />
              </span>
              <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-[13px]">
                Innovate &bull; Build &bull; Transform
              </span>
            </div>

            {/* Main Headline (Line-by-Line Reveal) */}
            <h1 className="mt-6 text-[2.25rem] font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem]">
              <span
                style={{ animationDelay: "0.16s" }}
                className="hero-line-reveal block"
              >
                <span className="text-white">Sarvagya </span>
                <span className="bg-gradient-to-r from-[#2e90ff] via-[#27b8ff] to-[#2ee5e0] bg-clip-text text-transparent">
                  Institute
                </span>
              </span>

              <span
                style={{ animationDelay: "0.28s" }}
                className="hero-line-reveal mt-1 block text-white"
              >
                Turning Ideas into
              </span>

              <span
                style={{ animationDelay: "0.4s" }}
                className="hero-line-reveal mt-1 block"
              >
                <span className="bg-gradient-to-r from-[#4f8dff] via-[#34b3ff] to-[#28d7f7] bg-clip-text text-transparent">
                  Intelligent{" "}
                </span>
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#38e8df] via-[#4ff5ec] to-[#7ef9f5] bg-clip-text text-transparent">
                    Realities
                  </span>
                  {/* Subtle glowing cyan accent underline under "Realities" */}
                  <svg
                    viewBox="0 0 220 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 left-0 w-full"
                  >
                    <path
                      d="M3 8.5C62 3.2 148 2.8 217 7.5"
                      stroke="url(#realitiesUnderline)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient
                        id="realitiesUnderline"
                        x1="3"
                        y1="6"
                        x2="217"
                        y2="6"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.35" />
                        <stop offset="55%" stopColor="#3bf6ff" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </span>
            </h1>

            {/* Description */}
            <p
              style={{ animationDelay: "0.52s" }}
              className="hero-fade-up mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300/90 sm:text-base"
            >
              A leading technology company specializing in Software Development,
              VR/AR Solutions, IoT Innovations and more — empowering businesses
              with next-generation digital solutions.
            </p>

            {/* Five Compact Service Highlights */}
            <div
              style={{ animationDelay: "0.64s" }}
              className="hero-fade-up mt-8 grid grid-cols-2 gap-y-5 sm:grid-cols-5 sm:gap-y-0"
            >
              {SERVICE_HIGHLIGHTS.map((service, index) => {
                const IconComponent = service.Icon;
                const isLast = index === SERVICE_HIGHLIGHTS.length - 1;

                return (
                  <div
                    key={service.lines.join(" ")}
                    className={`group flex flex-col items-center px-2 text-center ${
                      !isLast ? "sm:border-r sm:border-slate-700/60" : ""
                    } ${index === 4 ? "col-span-2 sm:col-span-1" : ""}`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-[#091e3d]/90 text-cyan-300 shadow-[0_0_16px_rgba(14,165,233,0.18)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-cyan-300/70 group-hover:text-[#5ffbf1] group-hover:shadow-[0_0_22px_rgba(34,211,238,0.42)]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="mt-2.5 text-[11.5px] font-medium leading-snug text-slate-200 transition-colors group-hover:text-white sm:text-xs">
                      {service.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Call-To-Action Buttons */}
            <div
              style={{ animationDelay: "0.76s" }}
              className="hero-fade-up mt-9 flex flex-wrap items-center gap-5 sm:gap-6"
            >
              <a
                href="#expertise"
                onClick={(e) => scrollToTarget(e, "#expertise")}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#3bf6ff] via-[#22d3ee] to-[#1d9bf0] px-7 py-3.5 text-[15px] font-bold text-[#031529] shadow-[0_0_30px_rgba(34,211,238,0.52)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(59,246,255,0.78)] active:scale-95"
              >
                <span>Explore Our Services</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={() => setStoryOpen(true)}
                className="group inline-flex items-center gap-3.5 rounded-full py-1.5 pr-3 text-[15px] font-semibold text-slate-100 transition-colors duration-300 hover:text-cyan-300 active:scale-95"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/55 bg-[#071830]/80 text-white shadow-[0_0_18px_rgba(34,211,238,0.24)] transition-all duration-300 group-hover:scale-105 group-hover:border-cyan-300 group-hover:bg-cyan-400/15 group-hover:text-cyan-200 group-hover:shadow-[0_0_26px_rgba(34,211,238,0.48)]">
                  <PlayIcon className="ml-0.5 h-3.5 w-3.5" />
                </span>
                <span>Watch Our Story</span>
              </button>
            </div>
          </div>

          {/* Right Futuristic Visual Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Bottom Scroll-Down Indicator */}
      <div className="absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          aria-label="Scroll down to Expertise section"
          onClick={(e) => scrollToTarget(e, "#expertise")}
          className="group flex h-10 w-6 items-center justify-center rounded-full border border-cyan-300/45 bg-[#051226]/75 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.22)] backdrop-blur-sm transition-all duration-300 hover:border-cyan-300 hover:text-white hover:shadow-[0_0_24px_rgba(34,211,238,0.45)]"
        >
          <ChevronDownIcon className="hero-scroll-bob h-3.5 w-3.5" />
        </button>
        <span
          aria-hidden="true"
          className="h-5 w-[1.5px] bg-gradient-to-b from-cyan-400/60 to-transparent"
        />
      </div>

      {/* Interactive "Watch Our Story" Showcase Modal */}
      {storyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sarvagya-story-title"
          onClick={() => setStoryOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020612]/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl border border-cyan-400/35 bg-[#061329]/95 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(34,211,238,0.22)] sm:p-8"
          >
            <button
              type="button"
              aria-label="Close story modal"
              onClick={() => setStoryOpen(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-[#0b2144] text-slate-300 transition-colors hover:border-cyan-300 hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3.5">
              <img
                src={logo}
                alt="Sarvagya Institute"
                className="h-12 w-auto object-contain drop-shadow-[0_0_14px_rgba(34,211,238,0.45)]"
              />
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
                  Our Vision &bull; Sarvagya Institute
                </span>
                <h3
                  id="sarvagya-story-title"
                  className="mt-0.5 text-xl font-bold text-white sm:text-2xl"
                >
                  Engineering Intelligent Realities
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Sarvagya Institute partners with forward-thinking enterprises to
              architect custom software platforms, photorealistic VR training
              environments, spatial AR experiences, and connected IoT ecosystems
              built for measurable real-world impact.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Software", "Custom Platforms"],
                ["VR & 3D", "Immersive Worlds"],
                ["AR Tech", "Spatial Solutions"],
                ["Smart IoT", "Connected Edge"],
              ].map(([title, subtitle]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-cyan-400/20 bg-[#091d3b]/70 p-3 text-center"
                >
                  <div className="text-sm font-bold text-cyan-300">{title}</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    {subtitle}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  setStoryOpen(false);
                  scrollToTarget(e, "#expertise");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3bf6ff] to-[#1d9bf0] px-5 py-2.5 text-sm font-bold text-[#031529] shadow-[0_0_20px_rgba(34,211,238,0.4)]"
              >
                <span>Explore Our Expertise</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
