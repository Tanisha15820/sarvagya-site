import { useEffect, useRef } from "react";
import logo from "../assets/sarvagyaLogo.png";
import { EXPERTISE } from "./expertiseData";
import "./Expertise.css";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const TILT = [-3, 2, -2.5, 3];
const DROP = [6, -4, 5, -3];

function Glyph({ map }) {
    return (
        <svg className="glyph" viewBox="0 0 5 5" aria-hidden="true">
            {map.map((row, y) =>
                [...row].map((c, x) =>
                    c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" /> : null
                )
            )}
        </svg>
    );
}

function CategoryVisual({ name }) {
    if (name === "AR & VR") {
        return (
            <svg className="exp-visual-svg" viewBox="0 0 180 56" fill="none" aria-hidden="true">
                <ellipse cx="90" cy="28" rx="64" ry="18" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M52 14V9h7M128 14V9h-7M52 42v5h7M128 42v5h-7" stroke="#5ffbf1" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M90 10L109 21V39L90 50L71 39V21L90 10Z" fill="#0ea5e9" fillOpacity="0.16" stroke="#5ffbf1" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M71 21L90 31L109 21M90 31V50" stroke="#38bdf8" strokeWidth="1.3" />
                <circle cx="90" cy="31" r="2.4" fill="#ffffff" />
            </svg>
        );
    }

    if (name === "AUTOMOTIVE") {
        return (
            <svg className="exp-visual-svg" viewBox="0 0 180 56" fill="none" aria-hidden="true">
                <path d="M24 41H156" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 4" />
                <path
                    d="M42 35L53 21C56 17.5 61 16 67 16H106C113 16 119 18 124 22L136 27C142 29 145 32 145 36V38H38V36C38 35.4 40 35 42 35Z"
                    fill="#0ea5e9"
                    fillOpacity="0.18"
                    stroke="#5ffbf1"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
                <circle cx="62" cy="39" r="6" fill="#06142e" stroke="#38bdf8" strokeWidth="1.8" />
                <circle cx="62" cy="39" r="2" fill="#5ffbf1" />
                <circle cx="122" cy="39" r="6" fill="#06142e" stroke="#38bdf8" strokeWidth="1.8" />
                <circle cx="122" cy="39" r="2" fill="#5ffbf1" />
                <path d="M68 23H104" stroke="#bae6fd" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
                <path d="M148 25C153 27 156 30 158 34M153 21C159 24 163 28 166 34" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
            </svg>
        );
    }

    if (name === "IOT") {
        return (
            <svg className="exp-visual-svg" viewBox="0 0 180 56" fill="none" aria-hidden="true">
                <line x1="90" y1="28" x2="46" y2="14" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.3" />
                <line x1="90" y1="28" x2="134" y2="14" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.3" />
                <line x1="90" y1="28" x2="46" y2="42" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.3" />
                <line x1="90" y1="28" x2="134" y2="42" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.3" />
                <line x1="90" y1="28" x2="28" y2="28" stroke="#2dd4bf" strokeOpacity="0.5" strokeWidth="1.2" />
                <line x1="90" y1="28" x2="152" y2="28" stroke="#2dd4bf" strokeOpacity="0.5" strokeWidth="1.2" />
                {[
                    [46, 14],
                    [134, 14],
                    [46, 42],
                    [134, 42],
                    [28, 28],
                    [152, 28],
                ].map(([nx, ny], idx) => (
                    <g key={idx}>
                        <circle cx={nx} cy={ny} r="4" fill="#06142e" stroke="#5ffbf1" strokeWidth="1.4" />
                        <circle cx={nx} cy={ny} r="1.4" fill="#a5f3fc" />
                    </g>
                ))}
                <circle cx="90" cy="28" r="10.5" fill="#0a2554" stroke="#38bdf8" strokeWidth="1.8" />
                <circle cx="90" cy="28" r="4.5" fill="#5ffbf1" />
            </svg>
        );
    }

    return (
        <svg className="exp-visual-svg" viewBox="0 0 180 56" fill="none" aria-hidden="true">
            <rect x="36" y="12" width="32" height="32" rx="6" fill="#0ea5e9" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="1.4" />
            <rect x="74" y="8" width="32" height="40" rx="6" fill="#22d3ee" fillOpacity="0.16" stroke="#5ffbf1" strokeWidth="1.6" />
            <rect x="112" y="16" width="32" height="28" rx="6" fill="#0ea5e9" fillOpacity="0.16" stroke="#38bdf8" strokeWidth="1.4" />
            <path d="M44 24H60M44 30H56M82 22H98M82 28H96M82 34H92M120 26H136M120 32H130" stroke="#a5f3fc" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="68" cy="28" r="2" fill="#5ffbf1" />
            <circle cx="112" cy="28" r="2" fill="#5ffbf1" />
        </svg>
    );
}

function CardBack() {
    return (
        <svg viewBox="0 0 200 276" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="expBackStroke" x1="10" y1="10" x2="190" y2="266" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5ffbf1" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.85" />
                </linearGradient>
                <radialGradient id="expMedallionGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
                    <stop offset="70%" stopColor="#081e44" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#041026" stopOpacity="1" />
                </radialGradient>
            </defs>
            <rect x="10" y="10" width="180" height="256" rx="10" stroke="url(#expBackStroke)" strokeWidth="1.3" />
            <path d="M10 60 Q40 20 70 10M190 60 Q160 20 130 10M10 216 Q40 256 70 266M190 216 Q160 256 130 266" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.1" />
            <path d="M100 30 L170 138 L100 246 L30 138Z" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.3" />
            <path d="M100 48 L152 138 L100 228 L48 138Z" stroke="#5ffbf1" strokeOpacity="0.32" strokeWidth="1" />
            <path d="M30 138 L12 120M30 138 L12 156M170 138 L188 120M170 138 L188 156" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.1" />
            <circle cx="100" cy="26" r="4" stroke="#5ffbf1" strokeWidth="1.2" />
            <circle cx="100" cy="250" r="4" stroke="#5ffbf1" strokeWidth="1.2" />
            <circle cx="22" cy="22" r="2.5" fill="#38bdf8" />
            <circle cx="178" cy="22" r="2.5" fill="#38bdf8" />
            <circle cx="22" cy="254" r="2.5" fill="#38bdf8" />
            <circle cx="178" cy="254" r="2.5" fill="#38bdf8" />
            <circle cx="100" cy="138" r="44" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="100" cy="138" r="38" fill="url(#expMedallionGlow)" stroke="#5ffbf1" strokeOpacity="0.7" strokeWidth="1.4" />
            <image href={logo} x="74" y="108" width="52" height="60" preserveAspectRatio="xMidYMid meet" />
        </svg>
    );
}

export default function Expertise() {
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const titleRef = useRef(null);
    const barRef = useRef(null);
    const arc1 = useRef(null);
    const arc2 = useRef(null);
    const cardRefs = useRef([]);

    useEffect(() => {
        const sec = sectionRef.current;
        const stage = stageRef.current;
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        let L = {};
        let raf = 0;

        const layout = () => {
            const W = innerWidth, H = innerHeight, wide = W >= 820;
            const w = wide ? clamp(W * 0.2, 180, 280) : clamp(W * 0.4, 140, 200);
            stage.style.setProperty("--w", w + "px");
            L = { w, h: w * 1.38, wide, H };
        };

        const update = () => {
            const r = sec.getBoundingClientRect();
            const total = sec.offsetHeight - innerHeight;
            const p = reduce ? 1 : clamp(-r.top / total);
            const spread = ease(clamp(p / 0.3));
            const { w, h, wide, H } = L;

            cardRefs.current.forEach((c, i) => {
                if (!c) return;
                const k = i - 1.5;
                const fx = k * w * 0.2, fy = H * 0.16, fr = k * 7;
                const sx = wide ? k * w * 1.1 : ((i % 2) - 0.5) * w * 1.08;
                const sy = wide ? H * 0.14 + DROP[i] : (Math.floor(i / 2) - 0.5) * h * 1.04 + H * 0.12;
                const f = ease(clamp((p - 0.34 - i * 0.1) / 0.16));
                c.style.transform =
                    `translate3d(${lerp(fx, sx, spread)}px,${lerp(fy, sy, spread)}px,0) ` +
                    `rotateZ(${lerp(fr, TILT[i], spread)}deg) rotateY(${180 * (1 - f)}deg) rotateX(${f * 6}deg)`;
                c.style.zIndex = i + (f > 0.5 ? 10 : 0);
            });

            titleRef.current.style.transform = `translateY(${-p * 40}px)`;
            titleRef.current.style.opacity = 1 - clamp((p - 0.55) / 0.4) * 0.35;
            const d = ease(clamp(p / 0.9));
            arc1.current.style.strokeDashoffset = 1 - d;
            arc2.current.style.strokeDashoffset = 1 - clamp(d * 1.15 - 0.1);
            barRef.current.style.transform = `translateY(${p * 50}px)`;
        };

        const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
        const onResize = () => { layout(); update(); };

        layout(); update();
        addEventListener("scroll", onScroll, { passive: true });
        addEventListener("resize", onResize);
        return () => {
            cancelAnimationFrame(raf);
            removeEventListener("scroll", onScroll);
            removeEventListener("resize", onResize);
        };
    }, []);

    return (
        <section id="expertise" className="expertise" ref={sectionRef} aria-label="Our expertise">
            <div className="stage" ref={stageRef}>
                <div className="exp-grid-bg" aria-hidden="true" />

                <svg className="arc" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                        <linearGradient id="expArcBlue" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1d7dfa" stopOpacity="0.15" />
                            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.85" />
                            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
                        </linearGradient>
                        <linearGradient id="expArcCyan" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
                            <stop offset="50%" stopColor="#5ffbf1" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3" />
                        </linearGradient>
                    </defs>
                    <path ref={arc1} d="M-40 560 C 200 520, 330 330, 560 300 S 900 180, 1060 60" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
                    <path ref={arc2} className="g" d="M-40 600 C 220 570, 350 390, 580 360 S 920 240, 1060 120" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
                </svg>

                <h2 ref={titleRef}>
                    <span className="exp-eyebrow-wrap">
                        <small>Technology we build for businesses</small>
                    </span>
                    <span className="exp-title-text">EXPERTISE</span>
                </h2>

                {EXPERTISE.map((c, i) => (
                    <div className="card" key={c.name} ref={(el) => (cardRefs.current[i] = el)}>
                        <div className="card-inner">
                            <div className="face back"><CardBack /></div>
                            <div className="face front">
                                <header>
                                    <div>
                                        <span className="exp-card-index">{`0${i + 1}`}</span>
                                        <h3>{c.name}</h3>
                                    </div>
                                    <Glyph map={c.glyph} />
                                </header>
                                <div className="exp-visual-banner">
                                    <CategoryVisual name={c.name} />
                                </div>
                                <ul>{c.items.map((t) => <li key={t}>{t}</li>)}</ul>
                                <footer><Glyph map={c.glyph} /><span>{c.name}</span></footer>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="bar" aria-hidden="true"><i ref={barRef} /></div>
            </div>
        </section>
    );
}
