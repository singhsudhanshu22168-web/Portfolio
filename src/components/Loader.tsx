import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { Mark } from "@/components/TopBar";
import { profile } from "@/lib/data";

/** Short intro: counter runs to 100, then the sheet lifts away. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setN(100);
      setOut(true);
      setTimeout(onDone, 650);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const c = animate(0, 100, { duration: 1.15, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)), onComplete: finish });
    const fallback = setTimeout(finish, 2600);
    return () => {
      c.stop();
      clearTimeout(fallback);
    };
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[9000] flex flex-col justify-between bg-primary p-6 text-primary-foreground md:p-10"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={out ? { clipPath: "inset(0 0 100% 0)" } : undefined}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.12em] opacity-70">
        <span className="flex items-center gap-2.5">
          <Mark className="bg-primary-foreground text-primary" />
          {profile.name}
        </span>
        <span>Portfolio · 2026</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <p className="max-w-[15rem] text-sm leading-snug opacity-70">Frontend Developer &amp; B.Tech CSE student building responsive web interfaces.</p>
        <p className="text-[clamp(5rem,22vw,15rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums">
          {n}
          <span className="text-brand">.</span>
        </p>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-brand" style={{ transform: `scaleX(${n / 100})` }} />
    </motion.div>
  );
}
