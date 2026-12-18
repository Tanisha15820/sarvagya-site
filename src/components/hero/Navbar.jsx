import { useEffect, useRef, useState } from "react";
import logo from "../../assets/sarvagyaLogo.png";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "./HeroIcons";

const NAV_ITEMS = [
  { label: "Home", href: "#home", active: true },
  {
    label: "Services",
    href: "#expertise",
    dropdown: [
      {
        title: "Custom Software Development",
        desc: "Scalable web, mobile & enterprise platforms",
      },
      {
        title: "VR Models & Experiences",
        desc: "Immersive 3D simulations & virtual showrooms",
      },
      {
        title: "AR Solutions",
        desc: "Interactive augmented visualization & spatial apps",
      },
      {
        title: "IoT Solutions",
        desc: "Smart sensors, edge systems & cloud telemetry",
      },
      {
        title: "IT Consulting & Strategy",
        desc: "Architecture, integration & digital modernization",
      },
    ],
  },
  { label: "About", href: "#expertise" },
  {
    label: "Solutions",
    href: "#expertise",
    dropdown: [
      {
        title: "Enterprise Digital Ecosystems",
        desc: "End-to-end custom business automation",
      },
      {
        title: "Industrial Training Twins",
        desc: "Photorealistic VR/AR safety & skill modules",
      },
      {
        title: "Connected Fleet & Telematics",
        desc: "Automotive & industrial IoT intelligence",
      },
      {
        title: "White-Label Tech Delivery",
        desc: "Dedicated engineering teams for global partners",
      },
    ],
  },
  { label: "Careers", href: "#contact" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onNavigate }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleLinkClick = (e, href) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (onNavigate && href.startsWith("#")) {
      onNavigate(e, href);
    }
  };

  return (
    <header
      ref={navRef}
      className="hero-nav-enter relative z-40 w-full bg-[#040b18]/65 backdrop-blur-md"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between border-b border-cyan-400/15">
          {/* Left: Actual Sarvagya Institute Logo + Brand Name */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <img
              src={logo}
              alt="Sarvagya Institute logo"
              className="h-11 w-auto shrink-0 object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.38)] transition-transform duration-300 group-hover:scale-105 sm:h-12"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-none tracking-tight text-white sm:text-[21px]">
                Sarvagya
              </span>
              <span className="mt-1 text-[12px] font-medium leading-none tracking-[0.14em] text-[#2dd4bf] sm:text-[13px]">
                Institute
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown);
              const isOpen = openDropdown === item.label;

              return (
                <div
                  key={item.label}
                  className="relative py-2"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  {hasDropdown ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenDropdown(isOpen ? null : item.label)
                      }
                      className="group relative flex items-center gap-1.5 text-[15px] font-medium text-slate-200/90 transition-colors duration-200 hover:text-cyan-300"
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:text-cyan-300 ${
                          isOpen ? "rotate-180 text-cyan-300" : ""
                        }`}
                      />
                      <span
                        className={`pointer-events-none absolute -bottom-2.5 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-transform duration-300 ${
                          isOpen
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`group relative flex items-center text-[15px] font-medium transition-colors duration-200 ${
                        item.active
                          ? "text-[#2ee5e0]"
                          : "text-slate-200/90 hover:text-cyan-300"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`pointer-events-none absolute -bottom-2.5 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#2ee5e0] to-cyan-400 shadow-[0_0_10px_rgba(46,229,224,0.85)] transition-transform duration-300 ${
                          item.active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </a>
                  )}

                  {/* Dropdown Panel */}
                  {hasDropdown && (
                    <div
                      className={`absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3 transition-all duration-200 ${
                        isOpen
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none -translate-y-2 opacity-0"
                      }`}
                    >
                      <div className="rounded-2xl border border-cyan-400/25 bg-[#061328]/95 p-2.5 shadow-[0_20px_50px_rgba(2,8,23,0.85),0_0_25px_rgba(0,180,255,0.16)] backdrop-blur-xl">
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub.title}
                            href={item.href}
                            onClick={(e) => handleLinkClick(e, item.href)}
                            className="group/item block rounded-xl px-3.5 py-2.5 transition-colors duration-150 hover:bg-cyan-400/10"
                          >
                            <div className="flex items-center justify-between text-sm font-semibold text-white group-hover/item:text-cyan-300">
                              <span>{sub.title}</span>
                              <ArrowRightIcon className="h-3.5 w-3.5 -translate-x-1 text-cyan-400 opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                            </div>
                            <p className="mt-0.5 text-xs text-slate-400">
                              {sub.desc}
                            </p>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Get in Touch Button */}
          <div className="hidden items-center lg:flex">
            <a
              href="#expertise"
              onClick={(e) => handleLinkClick(e, "#expertise")}
              className="group inline-flex items-center gap-2.5 rounded-full border border-cyan-400/45 bg-[#071830]/75 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_18px_rgba(34,211,238,0.16),inset_0_0_12px_rgba(34,211,238,0.08)] transition-all duration-300 hover:border-cyan-300 hover:bg-cyan-400/15 hover:shadow-[0_0_26px_rgba(34,211,238,0.34)] active:scale-95"
            >
              <span>Get in Touch</span>
              <ArrowRightIcon className="h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#081933]/80 text-slate-100 transition-colors hover:border-cyan-300 hover:text-cyan-300 lg:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <div
        className={`overflow-hidden border-b border-cyan-400/20 bg-[#040d1e]/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          mobileOpen ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0 border-b-0"
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
          {NAV_ITEMS.map((item) => {
            const hasDropdown = Boolean(item.dropdown);
            const expanded = mobileSubmenu === item.label;

            if (!hasDropdown) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`block rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                    item.active
                      ? "bg-cyan-400/10 text-[#2ee5e0]"
                      : "text-slate-200 hover:bg-white/5 hover:text-cyan-300"
                  }`}
                >
                  {item.label}
                </a>
              );
            }

            return (
              <div key={item.label} className="rounded-xl">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSubmenu(expanded ? null : item.label)
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-cyan-300"
                >
                  <span>{item.label}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 text-cyan-300 transition-transform duration-200 ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="mt-1 space-y-1 border-l border-cyan-400/25 pl-4 ml-4">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.title}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-300"
                      >
                        <div className="font-medium text-white">{sub.title}</div>
                        <div className="text-xs text-slate-400">{sub.desc}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-3">
            <a
              href="#expertise"
              onClick={(e) => handleLinkClick(e, "#expertise")}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400/50 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]"
            >
              <span>Get in Touch</span>
              <ArrowRightIcon className="h-4 w-4 text-cyan-300" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
