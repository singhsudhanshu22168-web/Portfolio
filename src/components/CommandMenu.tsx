import { useEffect } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { ArrowUpRight, Certificate, Copy, GithubLogo, House, LinkedinLogo, Moon, PaperPlaneTilt, Rocket, Stack, Sun, Trophy, User } from "@/components/icons";
import { profile, projects } from "@/lib/data";
import { trackContactInteraction, trackEvent, trackOutboundProfile, trackProjectClick } from "@/lib/analytics";
import { scrollToId, scrollTop } from "@/lib/scroll";
import { copyEmail, openExternal, sections } from "@/lib/site";

const ICONS = { home: House, work: Rocket, events: Trophy, certifications: Certificate, stack: Stack, about: User, contact: PaperPlaneTilt };

export default function CommandMenu({ open, setOpen, theme, onTheme }: { open: boolean; setOpen: (v: boolean) => void; theme: "light" | "dark"; onTheme: () => void }) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [open, setOpen]);

  // Close first, then act, so smooth scroll is not fighting the dialog's scroll lock.
  const run = (fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 120);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title="Command menu" description="Jump to a section or open a link" showCloseButton={false}>
      <CommandInput placeholder="Where to? Try “projects” or “skills”" />
      <CommandList data-lenis-prevent>
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        <CommandGroup heading="Go to">
          {sections.map((s) => {
            const Icon = ICONS[s.id];
            return (
              <CommandItem
                key={s.id}
                value={`go ${s.label}`}
                onSelect={() =>
                  run(() => {
                    trackEvent("section_navigate", { event_category: "navigation", section_id: s.id, source: "command_menu" });
                    if (s.id === "home") scrollTop();
                    else scrollToId(s.id);
                  })
                }
              >
                <Icon weight="duotone" />
                {s.label}
              </CommandItem>
            );
          })}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem
            value="copy email address"
            onSelect={() =>
              run(() => {
                trackContactInteraction("email_link", "command_menu");
                void copyEmail();
              })
            }
          >
            <Copy weight="duotone" />
            Copy email
            <CommandShortcut>{profile.email}</CommandShortcut>
          </CommandItem>
          <CommandItem value="toggle theme dark light mode" onSelect={() => run(onTheme)}>
            {theme === "dark" ? <Sun weight="duotone" /> : <Moon weight="duotone" />}
            Switch to {theme === "dark" ? "light" : "dark"} theme
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Profiles & Repositories">
          <CommandItem
            value="github profile repositories"
            onSelect={() =>
              run(() => {
                trackOutboundProfile("github", "command_menu");
                openExternal(profile.github);
              })
            }
          >
            <GithubLogo weight="duotone" />
            GitHub
          </CommandItem>
          <CommandItem
            value="linkedin profile"
            onSelect={() =>
              run(() => {
                trackOutboundProfile("linkedin", "command_menu");
                openExternal(profile.linkedin);
              })
            }
          >
            <LinkedinLogo weight="duotone" />
            LinkedIn
          </CommandItem>
          {projects.map((p) => (
            <CommandItem
              key={p.id}
              value={`open ${p.title} github repository`}
              onSelect={() =>
                run(() => {
                  trackProjectClick(p.id, p.title, "command_menu");
                  openExternal(p.githubUrl);
                })
              }
            >
              <ArrowUpRight weight="bold" />
              {p.title} (GitHub)
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
