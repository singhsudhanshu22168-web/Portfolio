import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import Logo from "@/components/Logo";
import { Code } from "@/components/icons";
import { EASE, Reveal, SectionHead } from "@/components/motion";
import { trackEvent } from "@/lib/analytics";
import { skillGroups } from "@/lib/data";
import { logos } from "@/lib/logos";

export default function Stack() {
  return (
    <section id="stack" className="border-y bg-card/50">
      <div className="container-x py-24 md:py-36">
        <SectionHead
          index="05"
          label="Skills"
          title="Frontend tools I *build* with."
          lead="Technologies, styling tools and deployment workflows I use to build responsive web interfaces."
        />

        <Reveal className="mt-12 md:mt-16">
          <Tabs defaultValue={skillGroups[0].name} onValueChange={(tab) => trackEvent("skill_tab_select", { event_category: "engagement", tab_name: tab })}>
            <div className="-mx-5 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
              <TabsList className="h-auto rounded-full p-1">
                {skillGroups.map((g) => (
                  <TabsTrigger
                    key={g.name}
                    value={g.name}
                    className="rounded-full px-4 py-2 text-[0.875rem] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground"
                  >
                    {g.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {skillGroups.map((g) => (
              <TabsContent key={g.name} value={g.name} className="mt-6 min-h-[7.5rem]">
                <ul className="flex flex-wrap gap-3">
                  {g.items.map((s, i) => (
                    <motion.li
                      key={s.n}
                      initial={{ opacity: 0, y: -26, rotate: i % 2 ? 5 : -5 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="flex items-center gap-3 rounded-2xl border bg-card px-5 py-3.5 text-[1.05rem] font-medium shadow-card"
                    >
                      <span className="grid size-6 place-items-center text-muted-foreground">{s.logo ? <Logo id={s.logo} size={22} /> : <Code size={20} weight="duotone" />}</span>
                      {s.n}
                    </motion.li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        <Reveal className="mt-14">
          <p className="eyebrow">Core tools &amp; workflow</p>
        </Reveal>
        <ul className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {logos.map((l, i) => (
            <motion.li
              key={l.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.6, ease: EASE, delay: (i % 8) * 0.035 }}
            >
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={`${l.name}: ${l.note}`}
                    className="tile grid aspect-square w-full place-items-center rounded-2xl border bg-card shadow-card transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-float"
                  >
                    <Logo id={l.id} size={l.text ? 40 : 30} />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <span className="font-medium">{l.name}</span>
                  <span className="opacity-70"> · {l.note}</span>
                </TooltipContent>
              </Tooltip>
            </motion.li>
          ))}
        </ul>
        <p className="mt-6 text-[0.75rem] text-muted-foreground">Logos are trademarks of their respective owners, shown only to indicate tools I use.</p>
      </div>
    </section>
  );
}
