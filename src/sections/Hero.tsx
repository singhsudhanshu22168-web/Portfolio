import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import DotField from "@/components/DotField";
import Logo from "@/components/Logo";
import { ArrowDown, ArrowUpRight, GithubLogo, MapPin } from "@/components/icons";
import { CodeAnalyzerMock, LandingPageMock, VoiceAgentMock } from "@/components/mocks";
import { EASE, Magnetic, Marquee, Tilt, Words } from "@/components/motion";
import { trackEvent, trackOutboundProfile } from "@/lib/analytics";
import { profile } from "@/lib/data";
import { logos } from "@/lib/logos";
import { scrollToId } from "@/lib/scroll";

function Stage({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll();
  // The board starts leaned back and settles flat as you scroll into it.
  const rotateX = useSpring(useTransform(scrollY, [0, 520], [16, 0]), { stiffness: 90, damping: 22 });
  const scale = useSpring(useTransform(scrollY, [0, 520], [0.94, 1]), { stiffness: 90, damping: 22 });
  return (
    <motion.div
      className="container-x relative mt-14 md:mt-20"
      style={{ perspective: 1800 }}
      initial={{ opacity: 0, y: 80 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1.4, ease: EASE, delay: 0.55 }}
    >
      <motion.div style={{ rotateX, scale, transformOrigin: "50% 0%" }}>
        <Tilt max={4} className="relative mx-auto max-w-5xl">
          <div className="relative px-0 md:px-24" style={{ transformStyle: "preserve-3d" }}>
            <LandingPageMock className="mx-auto w-full" />

            <div className="absolute left-0 top-14 hidden w-52 md:block lg:-left-20" style={{ transform: "translateZ(70px)" }}>
              <div className="animate-float">
                <CodeAnalyzerMock compact />
              </div>
            </div>
            <div className="absolute bottom-10 right-0 hidden w-52 md:block lg:-right-20" style={{ transform: "translateZ(100px)" }}>
              <div className="animate-float [animation-delay:-3.5s]">
                <VoiceAgentMock compact />
              </div>
            </div>
            <span
              className="absolute -top-4 right-6 hidden items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-[12px] font-medium shadow-float sm:flex md:right-28"
              style={{ transform: "translateZ(50px)" }}
            >
              <span className="relative flex size-2">
                <i className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-500" />
                <i className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              Frontend Developer · B.Tech CSE
            </span>
          </div>
        </Tilt>
      </motion.div>
    </motion.div>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <DotField className="absolute inset-0 h-full w-full mask-fade-b" />
        <div className="absolute left-1/2 top-[-18rem] size-[58rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_91_55/0.16),transparent)]" />
      </div>

      <div className="container-x flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="flex items-center gap-2.5 rounded-full border bg-card/80 py-1.5 pl-3 pr-3.5 text-[0.8rem] shadow-card backdrop-blur"
        >
          <span className="relative flex size-2">
            <i className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-500" />
            <i className="relative size-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-medium">{profile.title}</span>
          <span className="h-3.5 w-px bg-border" />
          <span className="flex items-center gap-1 text-muted-foreground">
            <MapPin size={13} weight="fill" />
            {profile.location}
          </span>
        </motion.div>

        <h1 className="mt-7 max-w-[14ch] text-[clamp(3rem,8.8vw,7rem)] font-medium leading-[0.94] tracking-[-0.055em] md:max-w-none">
          <Words text="Sudhanshu Singh" play={ready} delay={0.2} className="md:block" />{" "}
          <Words text="*Frontend* Developer." play={ready} delay={0.38} className="md:block" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
          className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-muted-foreground md:text-lg"
        >
          I build modern, responsive and user-friendly web experiences with a focus on clean design, smooth interactions and thoughtful interfaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE, delay: 0.82 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <Button
              size="lg"
              className="group h-12 rounded-full pl-6 pr-2 text-[0.95rem]"
              onClick={() => {
                trackEvent("cta_click", { event_category: "engagement", cta_name: "view_my_work", location: "hero" });
                scrollToId("work");
              }}
            >
              View my work
              <span className="grid size-8 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:translate-y-0.5">
                <ArrowDown size={15} weight="bold" />
              </span>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild size="lg" variant="outline" className="group h-12 rounded-full bg-card px-6 text-[0.95rem]">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundProfile("github", "hero")}>
                <GithubLogo size={17} weight="duotone" />
                GitHub
                <ArrowUpRight size={14} weight="bold" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Button>
          </Magnetic>
        </motion.div>
      </div>

      <Stage ready={ready} />

      <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 1.2, delay: 1.1 }} className="mt-16 border-y bg-card/60 py-5 md:mt-24">
        <div className="container-x flex items-center gap-6">
          <p className="eyebrow hidden shrink-0 md:block">Tools I build with</p>
          <Marquee className="mask-fade-x min-w-0 flex-1 [--gap:2.75rem]" duration={46}>
            {logos.map((l) => (
              <span key={l.id} className="flex shrink-0 items-center gap-2.5 text-[0.95rem] font-medium text-foreground/80">
                <span className="grid size-6 place-items-center">
                  <Logo id={l.id} size={l.text ? 26 : 22} />
                </span>
                {!l.text && l.name}
              </span>
            ))}
          </Marquee>
        </div>
      </motion.div>
    </section>
  );
}
