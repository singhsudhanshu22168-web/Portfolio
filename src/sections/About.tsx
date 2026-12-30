import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Certificate, GraduationCap, HandWaving, MapPin } from "@/components/icons";
import { Reveal, Spot, Words } from "@/components/motion";
import { useIstClock } from "@/hooks/use-misc";
import { trackEvent } from "@/lib/analytics";
import { education, eventGallery, profile, type GalleryItem } from "@/lib/data";

function Gallery() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const [limit, setLimit] = useState(0);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const measure = () => {
      if (wrap.current && track.current) setLimit(Math.max(0, track.current.scrollWidth - wrap.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div ref={wrap} className="overflow-hidden rounded-3xl" data-cursor="drag">
        <motion.div ref={track} drag="x" dragConstraints={{ left: -limit, right: 0 }} dragElastic={0.08} className="flex w-max cursor-grab gap-4 active:cursor-grabbing">
          {eventGallery.map((item, i) => (
            <motion.figure
              key={`${item.title}-${item.image}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: (i % 5) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              onPointerDown={(e) => {
                startX.current = e.clientX;
              }}
              onClick={(e) => {
                if (Math.abs(e.clientX - startX.current) < 6) {
                  trackEvent("gallery_preview_open", { event_category: "engagement", item_title: item.title, category: item.category });
                  setSelected(item);
                }
              }}
              className="group relative h-80 w-[17.5rem] shrink-0 cursor-pointer overflow-hidden rounded-3xl border bg-muted shadow-card md:h-96 md:w-[22rem]"
            >
              <img
                src={item.image}
                alt={item.alt}
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover object-center transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-black/60 px-2.5 py-1 text-[0.68rem] font-medium text-white backdrop-blur-md">
                {item.category}
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/45 to-transparent p-5 pt-16 text-white">
                <p className="text-xl font-medium tracking-tight">{item.title}</p>
                <p className="mt-1 text-[0.82rem] leading-snug text-white/75">{item.detail}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl overflow-hidden rounded-3xl p-4 sm:p-6">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-[0.72rem] font-medium text-foreground">{selected.category}</span>
                </div>
                <DialogTitle className="mt-2 text-xl tracking-tight">{selected.title}</DialogTitle>
                <DialogDescription>{selected.detail}</DialogDescription>
              </DialogHeader>
              <div className="mt-2 flex max-h-[70vh] items-center justify-center overflow-hidden rounded-2xl border bg-muted/30 p-2">
                <img src={selected.image} alt={selected.alt} className="max-h-[65vh] w-auto max-w-full rounded-xl object-contain" />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default function About() {
  const time = useIstClock();
  return (
    <section id="about" className="container-x py-24 md:py-36">
      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-2 md:row-span-2">
          <div className="group relative h-full min-h-[26rem] overflow-hidden rounded-3xl bg-black">
            <img
              src={profile.portrait}
              alt="Sudhanshu Singh — Frontend Developer and B.Tech CSE Student"
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/60 to-transparent p-6 pt-24 text-white">
              <p className="text-2xl font-medium tracking-tight">{profile.name}</p>
              <p className="mt-1 text-sm text-white/70">{profile.title}</p>
            </div>
            <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-[0.75rem] font-medium text-white backdrop-blur-md">
              <HandWaving size={14} weight="fill" className="text-amber-300" />
              Hello
            </span>
          </div>
        </Reveal>

        <Reveal className="md:col-span-4" delay={0.06}>
          <Spot className="h-full rounded-3xl border bg-card p-7 shadow-card md:p-10">
            <p className="eyebrow flex items-center gap-2">
              <span className="text-brand-ink">[06]</span>
              About
            </p>
            <h2 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              <Words text="Computer Science student." className="block" />
              <Words text="*Frontend* developer." className="block" delay={0.15} />
            </h2>
            <div className="mt-6 grid gap-5 text-[1rem] leading-relaxed text-muted-foreground md:grid-cols-2">
              <p>
                I am pursuing my B.Tech in Computer Science and Engineering at R.R. Institute of Modern Technology, affiliated with AKTU. My primary focus is frontend development, where I enjoy turning ideas into responsive websites and modern, accessible user interfaces.
              </p>
              <p>
                Alongside coursework, I work on practical web projects and take part in hackathons and developer events such as RRGI Innovathon 2026, Nerds Hack Days Lucknow, and Android Nova 2.0, while continuing to learn new frontend tools and practices.
              </p>
            </div>
          </Spot>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.1}>
          <Spot className="dot-grid relative h-full overflow-hidden rounded-3xl border bg-card p-7 shadow-card">
            <p className="eyebrow">Based in</p>
            <p className="mt-4 font-mono text-[2.6rem] font-medium leading-none tracking-[-0.04em] tabular-nums">{time}</p>
            <p className="mt-3 flex items-center gap-1.5 text-[0.95rem] font-medium">
              <MapPin size={16} weight="fill" className="text-brand" />
              {profile.location}
            </p>
            <p className="mt-1 text-[0.82rem] text-muted-foreground">IST · UTC +5:30</p>
            <span className="absolute right-8 top-9 flex size-3" aria-hidden="true">
              <i className="absolute inset-0 animate-ping-slow rounded-full bg-brand" />
              <i className="relative size-3 rounded-full bg-brand" />
            </span>
          </Spot>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.14}>
          <Spot className="h-full rounded-3xl border bg-card p-7 shadow-card">
            <p className="eyebrow">Education</p>
            <ul className="mt-4 space-y-4">
              {education.map((e, i) => (
                <li key={e.t} className="flex gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-muted">
                    {i === 0 ? <GraduationCap size={16} weight="duotone" /> : <Certificate size={16} weight="duotone" />}
                  </span>
                  <span>
                    <span className="block text-[0.95rem] font-medium leading-snug">{e.t}</span>
                    <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted-foreground">{e.o}</span>
                    <span className="mt-0.5 block font-mono text-[0.7rem] text-muted-foreground">{e.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Spot>
        </Reveal>
      </div>

      <div id="gallery" className="mt-14">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-2xl font-medium tracking-[-0.03em] md:text-3xl">Event &amp; community moments</h3>
          <p className="eyebrow">Drag to explore · Click to preview →</p>
        </Reveal>
        <div className="mt-5">
          <Gallery />
        </div>
      </div>
    </section>
  );
}
