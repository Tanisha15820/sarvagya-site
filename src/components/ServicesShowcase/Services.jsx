import { useEffect, useRef, useState } from "react";
import "./Services.css";
import { SERVICES_ITEMS } from "./servicesContent";
import ServicesGlobeVisual from "./ServicesGlobeVisual";

function ArrowIcon({ className = "h-4 w-4" }) {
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

export default function Services() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (visible) return;
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!selectedService) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedService]);

  const scrollToExpertise = () => {
    setSelectedService(null);
    const target = document.getElementById("expertise");
    if (target) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Our Services"
      className="sarvagya-services-v2 relative w-full overflow-x-clip bg-[#020714] py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Radial Gradients & Flowing Blue Light Waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_55%_at_25%_55%,rgba(14,76,188,0.22)_0%,transparent_65%),radial-gradient(70%_50%_at_80%_45%,rgba(16,96,196,0.16)_0%,transparent_65%)]"
      />
      <svg
        viewBox="0 0 1440 840"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      >
        <defs>
          <linearGradient id="svcWaveGlow1" x1="0" y1="0" x2="420" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#1d7dfa" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#1d7dfa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="svcWaveGlow2" x1="1440" y1="0" x2="1080" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="65%" stopColor="#1d7dfa" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1d7dfa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="svcWaveGlow3" x1="0" y1="740" x2="380" y2="840" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="70%" stopColor="#1d7dfa" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1d7dfa" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Top-left silk wave */}
        <path
          d="M-30 145C110 135 235 80 360 -20"
          stroke="url(#svcWaveGlow1)"
          strokeWidth="2.4"
        />
        <path
          d="M-30 175C125 162 260 100 400 -20"
          stroke="url(#svcWaveGlow1)"
          strokeWidth="1"
          opacity="0.55"
        />
        {/* Top-right silk wave */}
        <path
          d="M1470 25C1360 115 1295 190 1160 225"
          stroke="url(#svcWaveGlow2)"
          strokeWidth="2.4"
        />
        {/* Bottom-left silk wave */}
        <path
          d="M-20 715C95 735 195 780 285 855"
          stroke="url(#svcWaveGlow3)"
          strokeWidth="2.4"
        />
        {/* Subtle ambient particles */}
        <circle cx="145" cy="240" r="1.6" fill="#67e8f9" opacity="0.55" />
        <circle cx="310" cy="145" r="1.3" fill="#38bdf8" opacity="0.45" />
        <circle cx="1220" cy="165" r="1.7" fill="#67e8f9" opacity="0.55" />
        <circle cx="1310" cy="610" r="1.5" fill="#38bdf8" opacity="0.5" />
        <circle cx="540" cy="740" r="1.4" fill="#5eead4" opacity="0.45" />
        <circle cx="960" cy="115" r="1.2" fill="#38bdf8" opacity="0.4" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Glowing OUR SERVICES Pill with Flanking Hairlines */}
          <div
            style={{ "--svc-delay": "0ms" }}
            className={`svc-reveal ${
              visible ? "is-visible" : ""
            } flex items-center justify-center gap-4`}
          >
            <span
              aria-hidden="true"
              className="hidden h-px w-24 bg-gradient-to-r from-transparent to-cyan-400/40 sm:block"
            />
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-[#081b38]/85 px-4 py-1.5 shadow-[0_0_24px_rgba(34,211,238,0.22),inset_0_1px_1px_rgba(165,243,252,0.25)] backdrop-blur-md">
              <span className="svc-dot-pulse inline-flex h-2 w-2 rounded-full bg-[#3bf6ff]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-100 sm:text-xs">
                OUR SERVICES
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-px w-24 bg-gradient-to-l from-transparent to-cyan-400/40 sm:block"
            />
          </div>

          {/* Main Heading with "Forward." in Cyan/Blue Gradient */}
          <h2
            style={{ "--svc-delay": "100ms" }}
            className={`svc-reveal ${
              visible ? "is-visible" : ""
            } mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[3rem]`}
          >
            <span className="block">Technology Solutions That</span>
            <span className="mt-1 block">
              Move Businesses{" "}
              <span className="bg-gradient-to-r from-[#38e8df] via-[#22d3ee] to-[#2e90ff] bg-clip-text text-transparent">
                Forward.
              </span>
            </span>
          </h2>

          {/* Description */}
          <p
            style={{ "--svc-delay": "190ms" }}
            className={`svc-reveal ${
              visible ? "is-visible" : ""
            } mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-[15.5px]`}
          >
            We combine creativity, engineering and emerging technologies to
            build intelligent digital experiences that help businesses innovate,
            transform and grow.
          </p>
        </div>

        {/* Desktop Two-Column Main Content */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Large Glowing 3D Digital Globe Ecosystem */}
          <div
            style={{ "--svc-delay": "220ms" }}
            className={`svc-reveal ${
              visible ? "is-visible" : ""
            } lg:col-span-5`}
          >
            <ServicesGlobeVisual />
          </div>

          {/* Right Column: Five Glassmorphism Service Cards (1 Full-Width + 2x2 Grid) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SERVICES_ITEMS.map((service, idx) => (
              <div
                key={service.id}
                style={{ "--svc-delay": `${260 + idx * 80}ms` }}
                className={`svc-reveal ${visible ? "is-visible" : ""} ${
                  service.fullWidth ? "sm:col-span-2" : ""
                }`}
              >
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedService(service)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedService(service);
                    }
                  }}
                  aria-label={`Explore ${service.title}`}
                  className={`svc-glass-card group flex h-full w-full items-center gap-4 rounded-[20px] p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 sm:p-5 ${
                    service.fullWidth ? "sm:gap-6 sm:px-6 sm:py-5" : "gap-3.5"
                  }`}
                >
                  {/* Unique Futuristic 3D Visual Thumbnail with Mini Cyan Base Glow */}
                  <div
                    className={`relative shrink-0 ${
                      service.fullWidth
                        ? "h-[84px] w-[112px] sm:h-[96px] sm:w-[138px]"
                        : "h-[78px] w-[88px] sm:h-[84px] sm:w-[96px]"
                    }`}
                  >
                    {/* Subtle cyan pedestal glow beneath visual */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 left-1/2 h-4 w-[86%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.55)_0%,rgba(29,125,250,0.22)_55%,transparent_80%)] blur-[3px]"
                    />
                    <div
                      style={{
                        "--thumb-dur": service.thumbDuration,
                        "--thumb-delay": service.thumbDelay,
                      }}
                      className="svc-thumb-float relative h-full w-full overflow-hidden rounded-xl border border-cyan-400/25 bg-[#030918]"
                    >
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030a1a]/65 via-transparent to-transparent"
                      />
                    </div>
                  </div>

                  {/* Card Text Content */}
                  <div className="min-w-0 flex-1">
                    <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#38d9f5]">
                      {service.number} / {service.category}
                    </div>
                    <h3
                      className={`mt-1 font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-100 ${
                        service.fullWidth
                          ? "text-lg sm:text-[21px]"
                          : "text-[16px] sm:text-[17px]"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300/85 sm:text-[13px]">
                      {service.description}
                    </p>
                  </div>

                  {/* Circular Arrow Icon Button */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 bg-[#071835]/80 text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.16)] transition-all duration-300 group-hover:border-cyan-300 group-hover:bg-cyan-400/15 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(34,211,238,0.45)] sm:h-10 sm:w-10">
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Centered Explore All Services Button */}
        <div
          style={{ "--svc-delay": "520ms" }}
          className={`svc-reveal ${
            visible ? "is-visible" : ""
          } mt-12 flex justify-center lg:mt-14`}
        >
          <button
            type="button"
            onClick={scrollToExpertise}
            className="group inline-flex items-center gap-3 rounded-full border border-cyan-400/65 bg-[#061835]/80 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_26px_rgba(34,211,238,0.26),inset_0_0_14px_rgba(34,211,238,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-cyan-300 hover:bg-cyan-400/15 hover:shadow-[0_0_36px_rgba(34,211,238,0.48)] active:scale-95 sm:text-[15px]"
          >
            <span>Explore All Services</span>
            <ArrowIcon className="h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Smooth Bottom Transition Into Existing Expertise Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#071b3e]/70 to-[#124584]/55"
      />

      {/* Interactive Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="svc-modal-title"
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020612]/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-cyan-400/40 bg-[#06132a]/95 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(34,211,238,0.24)]"
          >
            <button
              type="button"
              aria-label="Close service details"
              onClick={() => setSelectedService(null)}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/35 bg-[#040e22]/85 text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-300 hover:text-white"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#030815]">
              <img
                src={selectedService.image}
                alt={selectedService.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132a] via-transparent to-transparent" />
              <span className="absolute left-5 top-5 rounded-full border border-cyan-400/35 bg-[#040e22]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300 backdrop-blur-md">
                {selectedService.number} / {selectedService.category}
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <h3
                id="svc-modal-title"
                className="text-2xl font-bold text-white"
              >
                {selectedService.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {selectedService.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-slate-200">
                {selectedService.details.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-full border border-slate-600/70 px-5 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={scrollToExpertise}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3bf6ff] to-[#1d9bf0] px-5 py-2 text-sm font-bold text-[#031529] shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                >
                  <span>Explore Expertise</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
