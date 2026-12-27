import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowUpRight, Certificate } from "@/components/icons";
import { Reveal, SectionHead, Spot } from "@/components/motion";
import { trackEvent } from "@/lib/analytics";
import { certifications, type CertificationItem } from "@/lib/data";

export default function Certifications() {
  const [selected, setSelected] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" className="container-x border-t py-24 md:py-36">
      <SectionHead
        index="04"
        label="Certifications"
        title="Verified *certifications.*"
        lead="Courses, challenge programs and hackathon certificates. Click any certificate to inspect it in full."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.06}>
            <Spot className="h-full overflow-hidden rounded-3xl border bg-card shadow-card">
              <button
                type="button"
                onClick={() => {
                  trackEvent("certificate_preview_open", { event_category: "engagement", certificate_title: cert.title, issuer: cert.issuer });
                  setSelected(cert);
                }}
                aria-label={`Open full preview of ${cert.title} certificate`}
                className="group flex h-full w-full flex-col text-left"
              >
                <div className="relative m-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.35rem] bg-muted/40 p-3">
                  <img
                    src={cert.image}
                    alt={cert.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="max-h-full w-full rounded-xl object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border bg-background/90 text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={14} weight="bold" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 pt-3">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-brand-ink">
                        <Certificate size={14} weight="duotone" />
                        {cert.issuer}
                      </span>
                      {cert.when && (
                        <span className="font-mono text-[0.7rem] text-muted-foreground">{cert.when}</span>
                      )}
                    </div>
                    <h3 className="mt-2.5 text-xl font-medium leading-snug tracking-[-0.025em]">{cert.title}</h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">{cert.detail}</p>
                  </div>
                  <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted-foreground transition-colors group-hover:text-foreground">
                    Click to preview →
                  </p>
                </div>
              </button>
            </Spot>
          </Reveal>
        ))}
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl overflow-hidden rounded-3xl p-4 sm:p-6">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-[0.72rem] font-medium text-foreground">{selected.issuer}</span>
                  {selected.when && <span className="font-mono text-[0.72rem] text-muted-foreground">{selected.when}</span>}
                </div>
                <DialogTitle className="mt-2 text-xl tracking-tight">{selected.title}</DialogTitle>
                <DialogDescription>{selected.detail}</DialogDescription>
              </DialogHeader>
              <div className="mt-2 flex max-h-[72vh] items-center justify-center overflow-hidden rounded-2xl border bg-muted/30 p-2">
                <img src={selected.image} alt={selected.alt} className="max-h-[67vh] w-auto max-w-full rounded-xl object-contain" />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
