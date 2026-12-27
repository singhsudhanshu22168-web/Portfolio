import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, GithubLogo } from "@/components/icons";
import { CodeAnalyzerMock, LandingPageMock, VoiceAgentMock } from "@/components/mocks";
import { SectionHead } from "@/components/motion";
import { useMediaQuery } from "@/hooks/use-misc";
import { trackProjectClick } from "@/lib/analytics";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const VISUAL: Record<string, { panel: string; node: ReactNode }> = {
  "landing-page": { panel: "bg-brand-soft", node: <LandingPageMock id="work" className="w-full max-w-[31rem]" /> },
  "code-analyzer": { panel: "bg-sky-100 dark:bg-sky-950/50", node: <CodeAnalyzerMock className="w-full max-w-[26rem]" /> },
  "voice-agent": { panel: "bg-brand-soft", node: <VoiceAgentMock className="w-full max-w-[22rem]" /> },
};

function Facts({ p }: { p: Project }) {
  const rows = [
    { k: "Focus", v: p.problem },
    { k: "Built", v: p.solution },
    { k: "Outcome", v: p.result },
  ];
  return (
    <dl className="divide-y border-y text-[0.875rem] leading-snug">
      {rows.map((r) => (
        <div key={r.k} className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5">
          <dt className="eyebrow pt-0.5 text-[0.65rem]">{r.k}</dt>
          <dd className={cn("text-muted-foreground", r.k === "Outcome" && "font-medium text-foreground")}>{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Actions({ p }: { p: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button asChild className="group h-10 rounded-full pl-4 pr-1.5">
        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackProjectClick(p.id, p.title, "work")}>
          <GithubLogo size={15} weight="duotone" />
          GitHub Repository
          <span className="grid size-7 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={14} weight="bold" />
          </span>
        </a>
      </Button>
      {p.liveUrl && (
        <Button asChild variant="outline" className="h-10 rounded-full px-4">
          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
            {p.liveLabel || "Live Demo"}
            <ArrowUpRight size={14} weight="bold" />
          </a>
        </Button>
      )}
    </div>
  );
}

function StackCard({ p, i, total, progress, desktop }: { p: Project; i: number; total: number; progress: MotionValue<number>; desktop: boolean }) {
  // Each card shrinks a little as the next one slides over it, so the pile reads as depth.
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.045]);
  const v = VISUAL[p.id];
  return (
    <div className="md:sticky md:top-0 md:flex md:h-screen md:items-center md:pb-16 md:pt-20">
      <motion.article
        style={desktop ? { scale, top: i * 18 } : undefined}
        className="relative grid w-full origin-top overflow-hidden rounded-[1.75rem] border bg-card shadow-float md:h-[min(35rem,calc(100vh-10rem))] md:grid-cols-[1fr_1.08fr]"
      >
        <div className="order-2 flex flex-col justify-between gap-5 p-6 md:order-1 md:p-9">
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow">{p.kind}</p>
              <p className="shrink-0 whitespace-nowrap font-mono text-[0.7rem] text-muted-foreground">
                <span className="text-brand-ink">0{i + 1}</span> / 0{total}
              </p>
            </div>
            <h3 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-medium leading-none tracking-[-0.04em]">{p.title}</h3>
            <p className="mt-2.5 text-[0.98rem] text-muted-foreground">{p.summary}</p>
          </div>
          <Facts p={p} />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Actions p={p} />
            <div className="flex flex-wrap gap-1.5 [@media(max-height:780px)]:md:hidden">
              {p.stack.slice(0, 4).map((s) => (
                <Badge key={s} variant="outline" className="rounded-full font-normal text-muted-foreground">
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <div className={cn("order-1 m-2 grid min-h-72 place-items-center overflow-hidden rounded-[1.35rem] p-6 md:order-2 md:min-h-0 md:p-8", v.panel)}>{v.node}</div>
      </motion.article>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="container-x pt-8 md:pt-12">
      <SectionHead
        index="02"
        label="Projects"
        title="Projects I have *built.*"
        lead="Three repositories from my GitHub, focused on clean interfaces and practical problem-solving."
      />
      <div ref={ref} className="mt-10 flex flex-col gap-5 md:mt-0 md:gap-0">
        {projects.map((p, i) => (
          <StackCard key={p.id} p={p} i={i} total={projects.length} progress={scrollYProgress} desktop={desktop} />
        ))}
      </div>
    </section>
  );
}
