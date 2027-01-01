import { Code2, Gamepad2 } from "lucide-react";

import interMarkUrl from "@/assets/brands/inter-mark.svg?url";
import ufmgLogoUrl from "@/assets/brands/ufmg-logo.svg?url";
import { cn } from "@/lib/utils";
import type { ExperienceId } from "@/lib/schemas";

/** Official artwork that keeps its native colors on a white tile (UFMG). Inter uses a branded orange tile. */
export const artworkExperienceIds = new Set<string>(["ufmg"]);

export function ExperienceMark({ id, className }: { id: string; className?: string }) {
  switch (id as ExperienceId) {
    case "inter":
      return <InterMark className={className} />;
    case "freelance":
      return <FreelanceMark className={className} />;
    case "ufmg":
      return <UfmgMark className={className} />;
    case "gaming":
      return <GamingMark className={className} />;
    default:
      return <LetterMark letter={id.slice(0, 1).toUpperCase()} className={className} />;
  }
}

function InterMark({ className }: { className?: string }) {
  return (
    <img
      src={interMarkUrl}
      alt=""
      className={cn("block h-full w-full object-contain", className)}
      draggable={false}
    />
  );
}

function UfmgMark({ className }: { className?: string }) {
  return (
    <img
      src={ufmgLogoUrl}
      alt=""
      className={cn("block h-full w-full object-contain", className)}
      draggable={false}
    />
  );
}

function FreelanceMark({ className }: { className?: string }) {
  return <Code2 className={className} strokeWidth={2} aria-hidden="true" />;
}

function GamingMark({ className }: { className?: string }) {
  return <Gamepad2 className={className} strokeWidth={2} aria-hidden="true" />;
}

function LetterMark({ letter, className }: { letter: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "Inter, ui-sans-serif, sans-serif", fontSize: "14px", fontWeight: 650 }}
      >
        {letter}
      </text>
    </svg>
  );
}
