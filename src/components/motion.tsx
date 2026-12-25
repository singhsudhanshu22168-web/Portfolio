import { useEffect, useRef, type CSSProperties, type MouseEvent as RMouseEvent, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({ children, delay = 0, y = 22, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Headline that rises word by word from a mask. Wrap a word in *asterisks* for the serif accent. */
export function Words({ text, className, delay = 0, play }: { text: string; className?: string; delay?: number; play?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const on = play ?? seen;
  const words = text.split(" ");
  return (
    <span ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map((w, i) => {
        const accent = w.startsWith("*");
        const clean = w.replace(/\*/g, "");
        return (
          <span key={i} aria-hidden="true" className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <motion.span
              className={cn("inline-block will-change-transform", accent && "serif-accent pr-[0.06em]")}
              initial={{ y: "112%", rotate: 4 }}
              animate={on ? { y: 0, rotate: 0 } : undefined}
              transition={{ duration: 1.05, delay: delay + i * 0.055, ease: EASE }}
            >
              {clean}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </span>
  );
}

export function NumberTicker({ value, suffix = "", decimals = 0, className }: { value: number; suffix?: string; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  useEffect(() => {
    if (!seen || !ref.current) return;
    const el = ref.current;
    const fmt = (v: number) => (decimals > 0 ? v.toFixed(decimals) : String(Math.round(v)));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = fmt(value);
      return;
    }
    const c = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => c.stop();
  }, [seen, value, decimals]);
  return (
    <span className={cn("tabular-nums", className)}>
      <span ref={ref}>0</span>
      {suffix && <span className="text-brand">{suffix}</span>}
    </span>
  );
}

/** Pulls its child toward the pointer. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const move = (e: RMouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div className={cn("inline-block", className)} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.div>
  );
}

/** Card whose border glows where the pointer is. */
export function Spot({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const move = (e: RMouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div className={cn("spot", className)} style={style} onMouseMove={move}>
      {children}
    </div>
  );
}

/** 3D tilt that follows the pointer across the whole element. */
export function Tilt({ children, className, max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 120, damping: 16 });
  const move = (e: RMouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => {
    px.set(0);
    py.set(0);
  };
  return (
    <div className={className} style={{ perspective: 1400 }} onMouseMove={move} onMouseLeave={leave}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

export function Marquee({ children, className, duration = 40, reverse = false }: { children: ReactNode; className?: string; duration?: number; reverse?: boolean }) {
  return (
    <div className={cn("group flex gap-(--gap) overflow-hidden [--gap:1rem]", className)} style={{ ["--duration" as string]: `${duration}s` }}>
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className="flex shrink-0 animate-marquee items-center justify-around gap-(--gap) group-hover:[animation-play-state:paused]"
          style={reverse ? { animationDirection: "reverse" } : undefined}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export function SectionHead({ index, label, title, lead, className }: { index: string; label: string; title: string; lead?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-5 md:flex-row md:items-end md:justify-between", className)}>
      <div>
        <Reveal>
          <p className="eyebrow flex items-center gap-2">
            <span className="text-brand-ink">[{index}]</span>
            {label}
          </p>
        </Reveal>
        <h2 className="mt-4 max-w-3xl text-[clamp(2.2rem,5.4vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.04em]">
          <Words text={title} />
        </h2>
      </div>
      {lead && (
        <Reveal delay={0.1} className="md:max-w-xs">
          <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
