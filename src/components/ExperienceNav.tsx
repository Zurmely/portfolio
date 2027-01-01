import type { CSSProperties } from "react";

import { ExperienceMark } from "@/components/ExperienceMarks";
import type { ExperienceView } from "@/components/types";
import type { ExperienceId } from "@/lib/schemas";

export function ExperienceNav({
  experiences,
  activeId,
  onSelect,
  orientation,
}: {
  experiences: ExperienceView[];
  activeId: ExperienceId;
  onSelect: (id: ExperienceId) => void;
  orientation: "vertical" | "horizontal";
}) {
  if (orientation === "horizontal") {
    return (
      <nav
        className="flex gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Experiences"
      >
        {experiences.map((experience) => {
          const active = experience.id === activeId;
          return (
            <button
              key={experience.id}
              type="button"
              data-experience-nav={experience.id}
              onClick={() => onSelect(experience.id)}
              aria-current={active ? "true" : undefined}
              style={{ "--brand": experience.brandColor } as CSSProperties}
              className="experience-box experience-box-chip"
            >
              <span className="experience-box-mark">
                <ExperienceMark id={experience.id} className="size-3.5" />
              </span>
              <span className="whitespace-nowrap text-sm font-medium">{experience.company}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Experiences">
      <ol className="space-y-2">
        {experiences.map((experience) => {
          const active = experience.id === activeId;
          return (
            <li key={experience.id}>
              <button
                type="button"
                data-experience-nav={experience.id}
                onClick={() => onSelect(experience.id)}
                aria-current={active ? "true" : undefined}
                style={{ "--brand": experience.brandColor } as CSSProperties}
                className="experience-box experience-box-card"
              >
                <span className="experience-box-mark">
                  <ExperienceMark id={experience.id} className="size-4" />
                </span>
                <span className="min-w-0 text-left">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-medium text-foreground">{experience.company}</span>
                    <span className="shrink-0 font-mono text-[10px] tracking-tight text-muted-foreground">
                      {experience.dates}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                    {experience.role}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-foreground/80">
                    {experience.cardSummary}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
