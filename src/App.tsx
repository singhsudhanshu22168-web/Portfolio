import { useCallback, useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import CommandMenu from "@/components/CommandMenu";
import Cursor from "@/components/Cursor";
import Dock from "@/components/Dock";
import Loader from "@/components/Loader";
import TopBar from "@/components/TopBar";
import { useTheme } from "@/hooks/use-theme";
import { initScroll, lockScroll } from "@/lib/scroll";
import About from "@/sections/About";
import Certifications from "@/sections/Certifications";
import Contact from "@/sections/Contact";
import Experience from "@/sections/Experience";
import Footer from "@/sections/Footer";
import Hero from "@/sections/Hero";
import Impact from "@/sections/Impact";
import Stack from "@/sections/Stack";
import Work from "@/sections/Work";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-brand" style={{ scaleX }} aria-hidden="true" />;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [command, setCommand] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => initScroll(), []);
  useEffect(() => lockScroll(command || loading), [command, loading]);

  const done = useCallback(() => {
    setReady(true);
    setLoading(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={120}>
        {loading && <Loader onDone={done} />}
        <Cursor />
        <ScrollProgress />
        <TopBar ready={ready} theme={theme} onTheme={toggle} onCommand={() => setCommand(true)} />
        <main>
          <Hero ready={ready} />
          <Impact />
          <Work />
          <Experience />
          <Certifications />
          <Stack />
          <About />
          <Contact />
        </main>
        <Footer />
        <Dock ready={ready} />
        <CommandMenu open={command} setOpen={setCommand} theme={theme} onTheme={() => toggle()} />
        <Toaster theme={theme} position="top-center" toastOptions={{ style: { borderRadius: 14, fontFamily: "var(--font-sans)" } }} />
      </TooltipProvider>
    </MotionConfig>
  );
}
