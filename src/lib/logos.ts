// Official brand colours (from each brand's public identity). Mono SVGs are tinted with these.
export type LogoDef = { id: string; name: string; color?: string; colored?: boolean; text?: boolean; note: string };

export const logos: LogoDef[] = [
  { id: "react", name: "React.js", color: "#61DAFB", note: "Component-based UI" },
  { id: "javascript", name: "JavaScript", color: "#F7DF1E", note: "Interactive web logic" },
  { id: "git", name: "Git", color: "#F05032", note: "Version control" },
  { id: "github", name: "GitHub", color: "#181717", note: "Repositories & collaboration" },
  { id: "vercel", name: "Vercel", color: "#11110F", note: "Frontend deployment" },
  { id: "visualstudiocode", name: "VS Code", color: "#007ACC", note: "Primary code editor" },
  { id: "python", name: "Python", color: "#3776AB", note: "Project backends & scripting" },
  { id: "murf", name: "Murf AI", text: true, note: "Voice synthesis integration" },
];

export const logoById = Object.fromEntries(logos.map((l) => [l.id, l]));
