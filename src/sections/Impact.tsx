import type { ReactNode } from "react";
import { Certificate, Code, GraduationCap, Rocket, Trophy } from "@/components/icons";
import { NumberTicker, Reveal, SectionHead, Spot } from "@/components/motion";
import { highlights } from "@/lib/data";
import { cn } from "@/lib/utils";

function Card({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={className}>
      <Spot className="h-full rounded-3xl border bg-card p-6 shadow-card md:p-7">{children}</Spot>
    </Reveal>
  );
}

function Stat({ value, decimals = 0, label, className }: { value: number; decimals?: number; label: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[clamp(3rem,6vw,4.75rem)] font-medium leading-none tracking-[-0.05em]">
        <NumberTicker value={value} decimals={decimals} />
      </p>
      <p className="mt-2 text-[0.95rem] font-medium">{label}</p>
    </div>
  );
}

export default function Impact() {
  const [proj, certs, events, cgpa] = highlights;
  return (
    <section id="impact" className="container-x py-24 md:py-36">
      <SectionHead
        index="01"
        label="Highlights"
        title="Key milestones at a *glance.*"
        lead="Academic foundation, frontend projects, technical events and verified certifications."
      />

      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-4">
        <Card className="md:col-span-2 md:row-span-2">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow">Repositories · GitHub</p>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-ink">
                  <Rocket size={18} weight="duotone" />
                </span>
              </div>
              <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-5">
                <Stat value={proj.value} label={proj.label} />
              </div>
              <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-muted-foreground">
                Hands-on projects built across React, TypeScript, Three.js, Tailwind CSS, Python and conversational AI interfaces.
              </p>
            </div>

            <div className="mt-7 space-y-2.5">
              {[
                { name: "Landing Page", tag: "React · Three.js" },
                { name: "Code Analyzer", tag: "HTML · CSS · JS · Python" },
                { name: "Voice Agent", tag: "JS · FastAPI · Murf AI" },
              ].map((item, i) => (
                <div key={item.name} className="flex items-center justify-between rounded-2xl border bg-background/60 px-4 py-2.5 text-[0.86rem]">
                  <span className="flex items-center gap-2.5 font-medium">
                    <span className={cn("grid size-6 place-items-center rounded-lg font-mono text-[0.7rem]", i === 0 ? "bg-brand text-white" : "bg-muted text-muted-foreground")}>
                      0{i + 1}
                    </span>
                    {item.name}
                  </span>
                  <span className="font-mono text-[0.72rem] text-muted-foreground">{item.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="md:col-span-2" delay={0.08}>
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">Academic Record · AKTU</p>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
              <GraduationCap size={18} weight="duotone" />
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
            <Stat value={cgpa.value} decimals={cgpa.decimals} label={cgpa.label} />
            <div className="flex gap-1.5 pb-1">
              {["B.Tech", "CSE", "AKTU"].map((tag) => (
                <span key={tag} className="rounded-md border px-2 py-1 font-mono text-[0.7rem] text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-4 text-[0.88rem] text-muted-foreground">{cgpa.detail}</p>
        </Card>

        <Card delay={0.14}>
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">Verified Learning</p>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <Certificate size={18} weight="duotone" />
            </span>
          </div>
          <Stat className="mt-5" value={certs.value} label={certs.label} />
          <p className="mt-3 text-[0.84rem] leading-snug text-muted-foreground">{certs.detail}</p>
        </Card>

        <Card delay={0.2}>
          <div className="flex items-start justify-between gap-4">
            <p className="eyebrow">Community &amp; Events</p>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
              <Trophy size={18} weight="duotone" />
            </span>
          </div>
          <Stat className="mt-5" value={events.value} label={events.label} />
          <div className="mt-4 flex items-center gap-2 text-[0.82rem] text-muted-foreground">
            <Code size={15} weight="duotone" className="shrink-0 text-brand" />
            <span>{events.detail}</span>
          </div>
        </Card>
      </div>
    </section>
  );
}
