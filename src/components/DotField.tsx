import { useEffect, useRef } from "react";

/** Dot grid that swells and warms to coral around the pointer. Pauses when off screen. */
export default function DotField({ className, gap = 26 }: { className?: string; gap?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const R = 170;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = 0;
    let rgb = "15 15 13";
    const m = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const readTheme = () => {
      rgb = getComputedStyle(document.documentElement).getPropertyValue("--dot").trim() || rgb;
    };
    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      m.x += (m.tx - m.x) * 0.14;
      m.y += (m.ty - m.y) * 0.14;
      const base = `rgb(${rgb.split(" ").join(",")}`;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const dx = x - m.x;
          const dy = y - m.y;
          const d = Math.hypot(dx, dy);
          const f = d < R ? 1 - d / R : 0;
          const amb = reduce ? 0 : Math.sin(x * 0.011 + t * 0.0007) * Math.cos(y * 0.013 + t * 0.0005);
          if (f > 0.02) {
            const push = f * f * 9;
            ctx.fillStyle = `rgba(255,91,55,${0.25 + f * 0.75})`;
            ctx.beginPath();
            ctx.arc(x + (dx / (d || 1)) * push, y + (dy / (d || 1)) * push, 1 + f * 2.4, 0, 6.283);
            ctx.fill();
          } else {
            ctx.fillStyle = `${base},${0.13 + amb * 0.07})`;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }
    };
    const loop = (t: number) => {
      raf = 0;
      if (!visible) return;
      const moving = Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) > 0.5;
      // Ambient shimmer runs at ~30fps; pointer motion runs at full rate.
      if (moving || t - last > 33) {
        draw(t);
        last = t;
      }
      if (!reduce || moving) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      m.tx = e.clientX - r.left;
      m.ty = e.clientY - r.top;
      start();
    };
    const leave = () => {
      m.tx = -9999;
      m.ty = -9999;
    };

    readTheme();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(cv);
    const mo = new MutationObserver(() => {
      readTheme();
      draw(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [gap]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
