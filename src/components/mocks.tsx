import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";
import {
  Check, Code, Microphone, Robot, Sparkle, SpeakerHigh, SquaresFour,
} from "@/components/icons";

/** Small interactive UI previews representing the three verified GitHub projects. */

function useCycle(n: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms]);
  return i;
}

function Chrome({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-float", className)}>
      <div className="flex items-center gap-2 border-b px-3.5 py-2.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-brand" />
          <i className="size-2.5 rounded-full bg-border" />
          <i className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="mx-auto rounded-full bg-muted px-3 py-1 font-mono text-[10px] text-muted-foreground">{url}</span>
        <span className="w-9" />
      </div>
      {children}
    </div>
  );
}

const LANDING_SECTIONS = ["Hero 3D", "Services", "Gallery", "Booking"];

/** Landing Page: interactive React + Three.js editorial showcase. */
export function LandingPageMock({ className, id = "hero" }: { className?: string; id?: string }) {
  const active = useCycle(4, 2400);
  return (
    <Chrome url="Landing-Page" className={className}>
      <div className="grid grid-cols-[auto_1fr]">
        <aside className="hidden w-36 flex-col gap-0.5 border-r p-2.5 sm:flex">
          <p className="mb-2 flex items-center gap-1.5 px-2 text-[11px] font-semibold tracking-tight">
            <span className="grid size-4 place-items-center rounded-[5px] bg-brand text-[8px] text-white">L</span>
            Atelier UI
          </p>
          {LANDING_SECTIONS.map((name, i) => (
            <span key={name} className={cn("flex items-center gap-2 rounded-md px-2 py-1.5 text-[10.5px] text-muted-foreground transition-colors", i === active && "bg-muted font-medium text-foreground")}>
              <SquaresFour size={12} weight={i === active ? "fill" : "regular"} />
              {name}
            </span>
          ))}
        </aside>
        <div className="p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[12px] font-semibold tracking-tight">Interactive 3D Hero</p>
            <div className="flex rounded-full bg-muted p-0.5">
              {["React", "Three.js", "Motion"].map((tech, i) => (
                <span key={tech} className={cn("relative px-2.5 py-1 text-[9.5px] font-medium transition-colors duration-500", i === active % 3 ? "text-primary-foreground" : "text-muted-foreground")}>
                  {i === active % 3 && <motion.i layoutId={`lp-${id}`} className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                  <span className="relative">{tech}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-xl border bg-neutral-950 p-3.5 text-amber-50">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 px-2 py-0.5 text-[8.5px] uppercase tracking-widest text-amber-200">
                <Sparkle size={10} weight="fill" />
                WebGL Centerpiece
              </span>
              <span className="font-mono text-[8.5px] text-amber-200/70">60 fps</span>
            </div>
            <p className="mt-2.5 font-serif text-[18px] leading-tight text-white">Editorial Visual Flow</p>
            <p className="mt-1 text-[9.5px] text-white/65">Responsive TypeScript components, smooth scroll transitions and booking modal.</p>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[
              { l: "Framework", v: "React 18" },
              { l: "3D Scene", v: "R3F + Drei" },
              { l: "Styling", v: "Tailwind" },
            ].map(({ l, v }) => (
              <div key={l} className="rounded-xl border p-2.5">
                <p className="text-[9px] text-muted-foreground">{l}</p>
                <p className="mt-1 text-[12px] font-semibold leading-none tracking-tight">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

const STAGES = ["Understand", "Investigate", "Hint", "Verify"];
const DNA_BARS = [
  [0.7, 0.45, 0.85, 0.55],
  [0.5, 0.8, 0.6, 0.9],
  [0.65, 0.55, 0.72, 0.95],
];

/** Code Analyzer (CodeMentor): 8-stage hint-first learning & Debugging DNA. */
export function CodeAnalyzerMock({ className, compact = false }: { className?: string; compact?: boolean }) {
  const stage = useCycle(4, 2600);
  return (
    <div className={cn("rounded-2xl border bg-card p-3.5 text-card-foreground shadow-float", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-tight">
          <Code size={13} weight="bold" className="text-sky-500" />
          CodeMentor DNA
        </p>
        <span className="rounded-full bg-sky-500/15 px-2 py-0.5 font-mono text-[8.5px] font-medium text-sky-600 dark:text-sky-300">
          {STAGES[stage]}
        </span>
      </div>

      <div className={cn("mt-3 flex items-end gap-1.5", compact ? "h-12" : "h-20")}>
        {DNA_BARS[stage % 3].map((v, i) => (
          <motion.span
            key={i}
            className={cn("flex-1 origin-bottom rounded-t-md", i === 3 ? "bg-sky-500" : "bg-sky-500/30")}
            animate={{ height: `${v * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
          />
        ))}
      </div>

      {!compact && (
        <div className="mt-3 space-y-1.5">
          {[
            "8-Stage Hint-First Journey",
            "C · Python · Java Test Sandbox",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[10px]">
              <Check size={11} weight="bold" className="text-emerald-500" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      )}
      <p className="mt-2.5 font-mono text-[8.5px] text-muted-foreground">EN / Hinglish · SQLite records</p>
    </div>
  );
}

/** Voice Agent (Day 9): Krishi Mitra -> Fasal Doctor specialist handoff. */
export function VoiceAgentMock({ className, compact = false }: { className?: string; compact?: boolean }) {
  const s = useCycle(3, 1900);
  const steps = [
    { l: "Krishi Mitra", d: "Main Agent", I: Microphone },
    { l: "Handoff", d: "Crop Query", I: Robot },
    { l: "Fasal Doctor", d: "Murf AI TTS", I: SpeakerHigh },
  ];
  return (
    <div className={cn("rounded-2xl border bg-card p-3.5 text-card-foreground shadow-float", className)}>
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-tight">
          <span className="grid size-5 place-items-center rounded-full bg-brand text-white">
            <Microphone size={11} weight="fill" />
          </span>
          Voice Studio
        </p>
        <span className="font-mono text-[9px] text-brand-ink">{steps[s].l}</span>
      </div>
      <div className={cn("mt-3 flex items-center justify-center gap-[3px]", compact ? "h-9" : "h-16")}>
        {Array.from({ length: compact ? 22 : 34 }, (_, i) => (
          <i
            key={i}
            className="w-[3px] origin-center animate-wave rounded-full bg-brand"
            style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 9) * -0.13}s`, opacity: 0.35 + ((i * 13) % 65) / 100 }}
          />
        ))}
      </div>
      {!compact && (
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {steps.map(({ l, d, I }, i) => (
            <div key={l} className={cn("rounded-lg border p-2 transition-colors duration-500", i === s && "border-brand/50 bg-brand-soft")}>
              <I size={13} weight={i === s ? "fill" : "regular"} className={i === s ? "text-brand-ink" : "text-muted-foreground"} />
              <p className="mt-1.5 text-[9.5px] font-medium leading-none">{l}</p>
              <p className="mt-1 font-mono text-[7.5px] leading-tight text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function LogoChip({ id, label }: { id: string; label: string }) {
  return (
    <span className="flex items-center gap-2 rounded-full border bg-card py-1.5 pl-2 pr-3.5 text-[13px] font-medium shadow-card">
      <span className="grid size-6 place-items-center">
        <Logo id={id} size={18} />
      </span>
      {label}
    </span>
  );
}
