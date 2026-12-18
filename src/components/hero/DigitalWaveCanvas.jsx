import { useEffect, useRef } from "react";

export default function DigitalWaveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    // Generate deterministic ambient background particles
    const particles = Array.from({ length: 46 }, (_, i) => ({
      xRatio: ((i * 73 + 19) % 100) / 100,
      yRatio: ((i * 41 + 11) % 82) / 100,
      radius: (i % 3) * 0.65 + 0.8,
      speedY: ((i % 4) + 1) * 0.11,
      phase: i * 0.85,
      cyan: i % 2 === 0,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle floating atmospheric star/data particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const driftY = prefersReducedMotion ? 0 : (t * p.speedY * 18) % height;
        const px = p.xRatio * width + Math.sin(t * 0.6 + p.phase) * 8;
        let py = p.yRatio * height - driftY;
        if (py < 0) py += height * 0.82;

        const twinkle = prefersReducedMotion
          ? 0.45
          : 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.8 + p.phase));

        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? `rgba(56, 224, 255, ${twinkle})`
          : `rgba(59, 130, 246, ${twinkle})`;
        ctx.fill();
      }

      // 2. Bottom 3D Perspective Dotted Digital Wave Mesh
      const rows = width < 640 ? 20 : 28;
      const cols = width < 640 ? 64 : 112;
      const waveTopBase = height - (width < 640 ? 115 : 155);
      const waveDepth = width < 640 ? 120 : 165;
      const phase = prefersReducedMotion ? 0.8 : t * 0.95;

      for (let r = 0; r < rows; r++) {
        const depthRatio = r / (rows - 1); // 0 = far horizon, 1 = foreground
        const perspective = Math.pow(depthRatio, 1.32);

        for (let c = 0; c <= cols; c++) {
          const xNorm = c / cols; // 0..1 across screen

          // Create two rich undulating wave crests on left & right with a smooth valley near center
          const envelope =
            0.55 +
            0.55 * Math.cos((xNorm - 0.28) * Math.PI * 2.2) +
            0.35 * Math.sin(xNorm * Math.PI * 3.4 + phase * 0.55);

          const primaryWave =
            Math.sin(xNorm * 8.2 + phase + depthRatio * 2.5) * 20;
          const secondaryWave =
            Math.cos(xNorm * 13.5 - phase * 0.75 + depthRatio * 3.8) * 10;

          const elevation = (primaryWave + secondaryWave) * (0.45 + 0.55 * envelope * 0.5);

          // Slight perspective fan-out from center
          const xSpread = 1 + perspective * 0.16;
          const px = (xNorm - 0.5) * width * xSpread + width * 0.5;
          if (px < -10 || px > width + 10) continue;

          const py = waveTopBase + perspective * waveDepth - elevation;

          // Brighter cyan highlights near wave crests
          const crestHighlight = Math.max(
            0,
            Math.min(1, (elevation + 22) / 44)
          );
          const alpha =
            (0.14 + crestHighlight * 0.62) *
            (0.32 + Math.sin(depthRatio * Math.PI) * 0.68);

          const dotSize = 0.85 + perspective * 1.15 + crestHighlight * 0.45;

          ctx.fillStyle =
            crestHighlight > 0.64
              ? `rgba(56, 232, 255, ${alpha.toFixed(3)})`
              : `rgba(29, 128, 255, ${alpha.toFixed(3)})`;

          ctx.fillRect(px, py, dotSize, dotSize);
        }
      }
    };

    const tick = (now) => {
      if (!isVisible) return;
      drawFrame(now);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(800);
    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion) {
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
