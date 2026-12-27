import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "@/components/icons";
import { EASE } from "@/components/motion";
import { Mark } from "@/components/TopBar";
import { isAnalyticsEnabled, setAnalyticsConsent, trackEvent, trackOutboundProfile, trackProjectClick } from "@/lib/analytics";
import { profile, projects } from "@/lib/data";
import { scrollToId, scrollTop } from "@/lib/scroll";
import { sections } from "@/lib/site";

export default function Footer() {
  const [analyticsOn, setAnalyticsOn] = useState(() => isAnalyticsEnabled());

  const toggleAnalytics = () => {
    const next = !analyticsOn;
    setAnalyticsConsent(next);
    setAnalyticsOn(next);
  };

  return (
    <footer className="container-x pb-28 pt-10 md:pt-16">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 text-[0.95rem] font-semibold tracking-tight">
            <Mark />
            {profile.name}
          </p>
          <p className="mt-4 max-w-xs text-[0.9rem] leading-relaxed text-muted-foreground">
            Frontend Developer and B.Tech CSE student at R.R. Institute of Modern Technology, AKTU.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">Navigate</p>
          <ul className="mt-4 space-y-2 text-[0.92rem]">
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("section_navigate", { event_category: "navigation", section_id: s.id, source: "footer" });
                    scrollToId(s.id);
                  }}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-[0.92rem]">
            {[
              { l: "GitHub", p: "github" as const, h: profile.github },
              { l: "LinkedIn", p: "linkedin" as const, h: profile.linkedin },
            ].map((x) => (
              <li key={x.l}>
                <a
                  href={x.h}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackOutboundProfile(x.p, "footer")}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {x.l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Projects</p>
          <ul className="mt-4 space-y-2 text-[0.92rem]">
            {projects.map((p) => (
              <li key={p.id}>
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackProjectClick(p.id, p.title, "footer")}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-14 flex select-none justify-between overflow-hidden text-[clamp(3.2rem,14vw,13.5rem)] font-medium leading-[0.82] tracking-[-0.07em]" aria-hidden="true">
        {"sudhanshu".split("").map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block transition-colors duration-300 hover:text-brand"
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: EASE, delay: i * 0.05 }}
          >
            {ch}
          </motion.span>
        ))}
        <span className="serif-accent">.</span>
      </p>

      <div className="mt-8 flex flex-col gap-4 border-t pt-6 text-[0.8rem] text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={toggleAnalytics}
            aria-pressed={analyticsOn}
            className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
          >
            Analytics: {analyticsOn ? "On" : "Off"}
          </button>
        </div>
        <button type="button" onClick={scrollTop} className="group flex items-center gap-2 self-start font-medium text-foreground md:self-auto">
          Back to top
          <span className="grid size-8 place-items-center rounded-full border transition-colors duration-300 group-hover:border-foreground group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUp size={14} weight="bold" />
          </span>
        </button>
      </div>
    </footer>
  );
}
