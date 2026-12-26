import { useEffect, useRef } from "react";

interface Puff {
  x: number;
  y: number;
  rRatio: number;
  vy: number;
  vx: number;
  phase: number;
  maxAlpha: number;
}

interface Spark {
  x: number;
  y: number;
  vy: number;
  phase: number;
  r: number;
}

export function HeroSteamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 480;
    let h = 340;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) {
        w = Math.floor(rect.width);
        h = Math.floor(rect.height);
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let ro: ResizeObserver | null = null;
    if ("ResizeObserver" in window && canvas.parentElement) {
      ro = new ResizeObserver(resize);
      ro.observe(canvas.parentElement);
    }

    const spawnPuff = (randomY = false): Puff => ({
      x: w * (0.22 + Math.random() * 0.56),
      y: randomY ? h * (0.2 + Math.random() * 0.72) : h * (0.78 + Math.random() * 0.16),
      rRatio: 0.075 + Math.random() * 0.075,
      vy: 0.34 + Math.random() * 0.42,
      vx: (Math.random() - 0.5) * 0.22,
      phase: Math.random() * Math.PI * 2,
      maxAlpha: 0.075 + Math.random() * 0.08,
    });

    const spawnSpark = (randomY = false): Spark => ({
      x: w * (0.2 + Math.random() * 0.6),
      y: randomY ? h * (0.2 + Math.random() * 0.72) : h * (0.76 + Math.random() * 0.18),
      vy: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      r: 1.2 + Math.random() * 1.8,
    });

    const puffs: Puff[] = Array.from({ length: 28 }, () => spawnPuff(true));
    const sparks: Spark[] = Array.from({ length: 11 }, () => spawnSpark(true));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        p.y -= p.vy;
        p.phase += 0.015;
        p.x += Math.sin(p.phase) * 0.38 + p.vx;

        const progress = 1 - p.y / h;
        const fadeIn = Math.min(1, progress * 2.8);
        const fadeOut = Math.max(0, 1 - Math.max(0, (progress - 0.42) / 0.58));
        const alpha = p.maxAlpha * fadeIn * fadeOut;

        if (alpha > 0.002) {
          const radius = w * p.rRatio * (0.65 + progress * 0.95);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          grad.addColorStop(0, `rgba(255, 242, 228, ${alpha.toFixed(4)})`);
          grad.addColorStop(0.5, `rgba(255, 198, 150, ${(alpha * 0.48).toFixed(4)})`);
          grad.addColorStop(1, "rgba(255, 198, 150, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.y < h * 0.04 || progress > 1.02) {
          puffs[i] = spawnPuff(false);
        }
      }

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.y -= s.vy;
        s.phase += 0.055;
        const sx = s.x + Math.sin(s.phase) * 8;
        const progress = 1 - s.y / h;
        const a = Math.max(0, 0.72 * (1 - progress));
        ctx.fillStyle = `rgba(255, 146, 60, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.y < h * 0.06) {
          sparks[i] = spawnSpark(false);
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (ro) ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-[20%] -left-[6%] z-10 h-[86%] w-[112%]"
      style={{
        mixBlendMode: "screen",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 26%, rgba(0,0,0,1) 74%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 26%, rgba(0,0,0,1) 74%, transparent 100%)",
      }}
    />
  );
}
