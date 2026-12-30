import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo, PaperPlaneTilt } from "@/components/icons";
import { Magnetic, Reveal, Words } from "@/components/motion";
import { trackContactInteraction, trackOutboundProfile } from "@/lib/analytics";
import { profile } from "@/lib/data";

const LINKS = [
  { label: "LinkedIn", text: "in/sudhanshu-singh-developer", href: profile.linkedin, Icon: LinkedinLogo },
  { label: "GitHub", text: "sudhanshu-singh-developer", href: profile.github, Icon: GithubLogo },
];

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    trackContactInteraction("contact_form", "contact");
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.name || "a visitor"}`);
    const body = encodeURIComponent(`${f.msg}\n\n${f.name}\n${f.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="container-x pb-10 pt-4 md:pb-16">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#0f0f0d] text-[#f6f4ef] md:rounded-[2.5rem]">
        <div
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(246_244_239/0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_left,#000,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_91_55/0.35),transparent)]" aria-hidden="true" />

        <div className="relative grid gap-12 p-7 md:p-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-2 text-white/55">
                <span className="text-brand">[07]</span>
                Contact
              </p>
            </Reveal>
            <h2 className="mt-5 text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.05em]">
              <Words text="Let's connect" className="block" />
              <Words text="and *collaborate.*" className="block" delay={0.15} />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-white/65">
                Open to frontend development internships, collaborative projects, and developer community conversations.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-8">
              <Magnetic strength={0.12}>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => trackContactInteraction("email_link", "contact")}
                  className="group inline-flex max-w-full items-center gap-3 rounded-full border border-white/15 bg-white/6 py-2 pl-5 pr-2 text-left backdrop-blur transition-colors duration-300 hover:bg-white/12"
                >
                  <span className="truncate text-[clamp(0.9rem,2.2vw,1.18rem)] font-medium tracking-tight">{profile.email}</span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:scale-110">
                    <EnvelopeSimple size={17} weight="bold" />
                  </span>
                </a>
              </Magnetic>
            </Reveal>

            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {LINKS.map(({ label, text, href, Icon }, i) => (
                <Reveal key={label} delay={0.18 + i * 0.05}>
                  <li>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackOutboundProfile(label.toLowerCase() as "github" | "linkedin", "contact")}
                      className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/12 bg-white/4 p-4 transition-colors duration-300 hover:border-white/30 hover:bg-white/8"
                    >
                      <span className="flex items-center justify-between">
                        <Icon size={22} weight="duotone" />
                        <ArrowUpRight
                          size={15}
                          weight="bold"
                          className="text-white/45 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                        />
                      </span>
                      <span>
                        <span className="block text-[0.95rem] font-medium">{label}</span>
                        <span className="block truncate font-mono text-[0.68rem] text-white/50">{text}</span>
                      </span>
                    </a>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.12}>
            <form onSubmit={submit} className="rounded-3xl bg-card p-6 text-card-foreground shadow-float md:p-8">
              <p className="text-xl font-medium tracking-tight">Send a message</p>
              <p className="mt-1 text-[0.85rem] text-muted-foreground">Opens your email app with the message ready to send.</p>
              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="c-name">Name</Label>
                  <Input
                    id="c-name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="h-11 rounded-xl"
                    value={f.name}
                    onChange={(e) => setF({ ...f, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="c-email">Email</Label>
                  <Input
                    id="c-email"
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="h-11 rounded-xl"
                    value={f.email}
                    onChange={(e) => setF({ ...f, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="c-msg">Message</Label>
                  <Textarea
                    id="c-msg"
                    required
                    placeholder="Tell me about the role or project"
                    className="min-h-32 rounded-xl"
                    value={f.msg}
                    onChange={(e) => setF({ ...f, msg: e.target.value })}
                  />
                </div>
              </div>
              <Button type="submit" size="lg" className="group mt-6 h-12 w-full rounded-full text-[0.95rem]">
                Send message
                <PaperPlaneTilt size={17} weight="fill" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
