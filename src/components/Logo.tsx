import { logoById } from "@/lib/logos";

// Brands whose mark is black: flip to off-white in dark mode so they stay visible.
const DARK_ON_DARK = new Set(["github", "express", "vercel", "render", "elevenlabs"]);

export default function Logo({ id, size = 24 }: { id: string; size?: number }) {
  const l = logoById[id];
  if (!l) return null;
  if (l.text) {
    return (
      <span className="text-center font-serif leading-[0.9]" style={{ fontSize: size * 0.42 }}>
        Murf
        <br />
        AI
      </span>
    );
  }
  const url = `/logos/${id}.svg`;
  if (l.colored) return <img src={url} width={size} height={size} alt={l.name} loading="lazy" draggable={false} />;
  return (
    <span
      className="logo-mark"
      role="img"
      aria-label={l.name}
      data-dark={DARK_ON_DARK.has(id) ? "1" : undefined}
      style={{ width: size, height: size, ["--m" as string]: `url(${url})`, ["--c" as string]: l.color }}
    />
  );
}
