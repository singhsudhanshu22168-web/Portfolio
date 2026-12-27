import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Cursor from "@/components/Cursor";
import Dock from "@/components/Dock";
import Loader from "@/components/Loader";
import TopBar from "@/components/TopBar";
import { useTheme } from "@/hooks/use-theme";
import { initAnalytics, trackEvent } from "@/lib/analytics";
import { initScroll, lockScroll } from "@/lib/scroll";
import Hero from "@/sections/Hero";

const Impact = lazy(() => import("@/sections/Impact"));
const Work = lazy(() => import("@/sections/Work"));
const Experience = lazy(() => import("@/sections/Experience"));
const Certifications = lazy(() => import("@/sections/Certifications"));
const Stack = lazy(() => import("@/sections/Stack"));
const About = lazy(() => import("@/sections/About"));
const Contact = lazy(() => import("@/sections/Contact"));
const Footer = lazy(() => import("@/sections/Footer"));
const CommandMenu = lazy(() => import("@/components/CommandMenu"));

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
  useEffect(() => initAnalytics(), []);
  useEffect(() => lockScroll(command || loading), [command, loading]);

  const handleThemeToggle = useCallback(
    (origin?: { x: number; y: number }) => {
      const nextTheme = theme === "dark" ? "light" : "dark";
      trackEvent("theme_toggle", { event_category: "engagement", theme: nextTheme });
      toggle(origin);
    },
    [theme, toggle]
  );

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
        <TopBar ready={ready} theme={theme} onTheme={handleThemeToggle} onCommand={() => setCommand(true)} />
        <main>
          <Hero ready={ready} />
          <Suspense fallback={null}>
            <Impact />
            <Work />
            <Experience />
            <Certifications />
            <Stack />
            <About />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <Dock ready={ready} />
        <Suspense fallback={null}>
          <CommandMenu open={command} setOpen={setCommand} theme={theme} onTheme={() => handleThemeToggle()} />
        </Suspense>
        <Toaster theme={theme} position="top-center" toastOptions={{ style: { borderRadius: 14, fontFamily: "var(--font-sans)" } }} />
      </TooltipProvider>
    </MotionConfig>
  );
}
