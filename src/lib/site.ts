import { toast } from "sonner";
import { profile } from "@/lib/data";

export const sections = [
  { id: "home", label: "Home" },
  { id: "work", label: "Projects" },
  { id: "events", label: "Events & Hackathons" },
  { id: "certifications", label: "Certifications" },
  { id: "stack", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const sectionIds = sections.map((s) => s.id);

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast.success("Email copied", { description: profile.email });
    return true;
  } catch {
    toast("Copy this email", { description: profile.email });
    return false;
  }
}

export function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export { profile };
