import { useEffect, useRef } from "react";

/**
 * The custom glossy arrow.
 *  - Positioned straight from the pointer event (browsers deliver at most one per frame). No springs, no
 *    requestAnimationFrame and no React state in the hot path, so it never lags behind the real pointer.
 *  - The image's hotspot (the tip of the arrowhead) is offset in CSS so the tip sits exactly on the click point.
 * Only replaces the system cursor on devices with a real pointer.
 */
const INTERACTIVE = "a, button, input, textarea, label, select, summary, [role='tab'], [role='option'], [role='menuitem'], [data-cursor]";

export default function Cursor() {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let target: Element | null = null;
    let over = false;

    const place = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      // Use the newest sample of this frame, not the first one.
      const ev = e.getCoalescedEvents?.().at(-1) ?? e;
      el.style.transform = `translate3d(${ev.clientX}px, ${ev.clientY}px, 0)`;
      el.style.opacity = "1";
      if (e.target !== target) {
        target = e.target as Element | null;
        const hot = !!target?.closest?.(INTERACTIVE);
        if (hot !== over) {
          over = hot;
          el.classList.toggle("hov", hot);
        }
      }
    };
    const hide = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", place, { passive: true });
    window.addEventListener("pointerdown", place, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", place);
      window.removeEventListener("pointerdown", place);
      root.removeEventListener("pointerleave", hide);
      root.classList.remove("has-cursor");
    };
  }, []);

  return <img ref={ref} src="/cursor-arrow.png" alt="" aria-hidden="true" draggable={false} className="cur-arrow" style={{ opacity: 0 }} />;
}
