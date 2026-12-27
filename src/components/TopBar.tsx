import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ArrowUpRight, MagnifyingGlass, Moon, Sun } from "@/components/icons";
import { EASE } from "@/components/motion";
import { useIstClock } from "@/hooks/use-misc";
import { trackOutboundProfile } from "@/lib/analytics";
import { profile } from "@/lib/data";
import { scrollTop } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <span className={cn("relative grid size-8 place-items-center rounded-[10px] bg-primary font-serif text-[1.35rem] italic leading-none text-primary-foreground", className)}>
      s
      <i className="absolute -right-0.5 -top-0.5 size-2 rounded-full border-2 border-background bg-brand" />
    </span>
  );
}

export default function TopBar({ ready, theme, onTheme, onCommand }: { ready: boolean; theme: "light" | "dark"; onTheme: (o: { x: number; y: number }) => void; onCommand: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const time = useIstClock();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 1, ease: EASE, delay: 0.1 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled && "border-border bg-background/75 backdrop-blur-xl"
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <button type="button" onClick={scrollTop} className="flex items-center gap-2.5" aria-label="Back to top">
          <Mark />
          <span className="text-left leading-none">
            <span className="block text-[0.95rem] font-semibold tracking-tight">{profile.name}</span>
            <span className="mt-1 hidden font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted-foreground sm:block">{profile.title}</span>
          </span>
        </button>

        <div className="flex items-center gap-1.5">
          <span className="mr-2 hidden items-center gap-2 font-mono text-[0.7rem] text-muted-foreground lg:flex" title="Local time in Lucknow">
            <i className="size-1.5 rounded-full bg-emerald-500" />
            LKO <span className="tabular-nums text-foreground">{time}</span> IST
          </span>
          <Button variant="outline" size="sm" onClick={onCommand} className="hidden h-9 gap-2 rounded-full pl-3 pr-2 text-muted-foreground md:inline-flex" aria-label="Open command menu">
            <MagnifyingGlass size={14} />
            Search
            <kbd className="rounded-md border bg-muted px-1.5 py-0.5 font-mono text-[0.62rem] text-foreground">Ctrl K</kbd>
          </Button>
          <Button variant="ghost" size="icon" onClick={onCommand} className="rounded-full md:hidden" aria-label="Open command menu">
            <MagnifyingGlass size={17} />
          </Button>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                onClick={(e) => onTheme({ x: e.clientX, y: e.clientY })}
              >
                {theme === "dark" ? <Sun size={17} weight="duotone" /> : <Moon size={17} weight="duotone" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{theme === "dark" ? "Light theme" : "Dark theme"}</TooltipContent>
          </Tooltip>
          <Button asChild size="sm" className="hidden h-9 rounded-full px-4 sm:inline-flex">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundProfile("github", "topbar")}>
              GitHub
              <ArrowUpRight size={15} weight="bold" />
            </a>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
