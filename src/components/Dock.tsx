import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Certificate, House, PaperPlaneTilt, Rocket, Stack, Trophy, User } from "@/components/icons";
import { EASE } from "@/components/motion";
import { useActiveSection, useMediaQuery } from "@/hooks/use-misc";
import { trackEvent } from "@/lib/analytics";
import { scrollToId, scrollTop } from "@/lib/scroll";
import { sectionIds, sections } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS = { home: House, work: Rocket, events: Trophy, certifications: Certificate, stack: Stack, about: User, contact: PaperPlaneTilt };
const BASE = 44;
const PEAK = 64;

function Item({ id, label, active, mouseX, magnify }: { id: keyof typeof ICONS; label: string; active: boolean; mouseX: MotionValue<number>; magnify: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  const dist = useTransform(mouseX, (v) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? v - b.left - b.width / 2 : Infinity;
  });
  const size = useSpring(useTransform(dist, [-130, 0, 130], [BASE, PEAK, BASE]), { mass: 0.12, stiffness: 190, damping: 14 });
  const Icon = ICONS[id];
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          ref={ref}
          type="button"
          aria-label={label}
          aria-current={active ? "true" : undefined}
          onClick={() => {
            trackEvent("section_navigate", { event_category: "navigation", section_id: id, source: "dock" });
            if (id === "home") scrollTop();
            else scrollToId(id);
          }}
          style={magnify ? { width: size, height: size } : { width: BASE, height: BASE }}
          whileTap={{ scale: 0.9 }}
          className={cn(
            "relative grid shrink-0 place-items-center rounded-[14px] text-muted-foreground transition-colors duration-300 hover:text-foreground",
            active && "text-primary-foreground hover:text-primary-foreground"
          )}
        >
          {active && <motion.span layoutId="dock-active" className="absolute inset-0 rounded-[14px] bg-primary" transition={{ type: "spring", stiffness: 320, damping: 30 }} />}
          <Icon size={20} weight={active ? "fill" : "duotone"} className="relative" />
        </motion.button>
      </TooltipTrigger>
      <TooltipContent sideOffset={10}>{label}</TooltipContent>
    </Tooltip>
  );
}

/** Floating dock: the site's main navigation. Icons swell under the pointer on desktop. */
export default function Dock({ ready }: { ready: boolean }) {
  const active = useActiveSection(sectionIds as unknown as string[]);
  const mouseX = useMotionValue(Infinity);
  const magnify = useMediaQuery("(hover: hover) and (pointer: fine)");
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <motion.nav
        aria-label="Sections"
        initial={{ y: 90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex h-[58px] items-end gap-1 rounded-[20px] border bg-background/80 p-[6px] shadow-float backdrop-blur-xl"
      >
        {sections.map((s) => (
          <Item key={s.id} id={s.id} label={s.label} active={active === s.id} mouseX={mouseX} magnify={magnify} />
        ))}
      </motion.nav>
    </div>
  );
}
