import { useCallback, useEffect, useState } from "react";

type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b0b0a" : "#faf9f7");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage blocked */
    }
  }, [theme]);

  const toggle = useCallback((origin?: { x: number; y: number }) => {
    const next = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
    type Transition = { ready: Promise<void>; finished: Promise<void> };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => Transition };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) return next();
    const root = document.documentElement;
    root.style.setProperty("--vt-x", `${origin?.x ?? window.innerWidth / 2}px`);
    root.style.setProperty("--vt-y", `${origin?.y ?? 0}px`);
    const vt = doc.startViewTransition(() => {
      root.classList.toggle("dark");
      next();
    });
    // A resize or a second click can abort the animation; the theme has still changed, so ignore it.
    vt.ready.catch(() => {});
    vt.finished.catch(() => {});
  }, []);

  return { theme, toggle };
}
