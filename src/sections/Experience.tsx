import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowDown, CheckCircle } from "@/components/icons";
import { Reveal, Spot, Words } from "@/components/motion";
import { trackEvent } from "@/lib/analytics";
import { eventsList, type EventItem } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const [selected, setSelected] = useState<EventItem | null>(null);

  return (
    <section id="events" className="container-x py-24 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <span className="text-brand-ink">[03]</span>
              Events &amp; Hackathons
            </p>
          </Reveal>
          <h2 className="mt-4 text-[clamp(2.2rem,5.4vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.04em]">
            <Words text="Hackathons, events &amp; *community.*" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
              Hackathons, developer meetups and student community involvement alongside my B.Tech CSE studies. Click any photo to view it larger.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-7 h-11 rounded-full bg-card px-5"
              onClick={() => {
                trackEvent("cta_click", { event_category: "navigation", cta_name: "view_certifications", location: "events" });
                scrollToId("certifications");
              }}
            >
              <ArrowDown size={16} weight="bold" />
              View certifications
            </Button>
          </Reveal>
        </div>

        <ol ref={ref} className="relative">
          <span className="absolute bottom-3 left-[9px] top-3 w-px bg-border" aria-hidden="true" />
          <motion.span className="absolute bottom-3 left-[9px] top-3 w-px origin-top bg-brand" style={{ scaleY }} aria-hidden="true" />
          {eventsList.map((item, i) => (
            <li key={item.title} className="relative pb-6 pl-10 last:pb-0 md:pl-14">
              <motion.span
                className="absolute left-0 top-7 grid size-[19px] place-items-center rounded-full border bg-background"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                aria-hidden="true"
              >
                <i className="size-2 rounded-full bg-brand" />
              </motion.span>
              <Reveal delay={i * 0.05}>
                <Spot className="rounded-3xl border bg-card p-6 shadow-card md:p-8">
                  <div className="grid gap-6 md:grid-cols-[1fr_11.5rem] md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted-foreground">{item.when}</p>
                        <span className="rounded-full bg-muted px-2.5 py-1 text-[0.7rem] font-medium text-foreground">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="mt-3 text-[1.5rem] font-medium leading-tight tracking-[-0.03em] md:text-[1.75rem]">{item.title}</h3>
                      <p className="mt-1 font-medium text-brand-ink">{item.org}</p>
                      <ul className="mt-5 space-y-3">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                            <CheckCircle size={18} weight="duotone" className="mt-0.5 shrink-0 text-brand" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        trackEvent("event_preview_open", { event_category: "engagement", event_title: item.title, category: item.category });
                        setSelected(item);
                      }}
                      aria-label={`Preview photo from ${item.title}`}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-muted md:aspect-square"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </button>
                  </div>
                </Spot>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl overflow-hidden rounded-3xl p-4 sm:p-6">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-[0.72rem] font-medium text-foreground">{selected.category}</span>
                  <span className="font-mono text-[0.72rem] text-muted-foreground">{selected.when}</span>
                </div>
                <DialogTitle className="mt-2 text-xl tracking-tight">{selected.title}</DialogTitle>
                <DialogDescription>{selected.org}</DialogDescription>
              </DialogHeader>
              <div className="mt-2 flex max-h-[70vh] items-center justify-center overflow-hidden rounded-2xl border bg-muted/30 p-2">
                <img src={selected.image} alt={selected.alt} className="max-h-[65vh] w-auto max-w-full rounded-xl object-contain" />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
