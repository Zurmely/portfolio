import type { CSSProperties } from "react";

import { ExperienceLogo } from "@/components/ExperienceLogo";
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
              style={
                {
                  "--brand": experience.brandColor,
                  "--brand-active": experience.brandActiveColor,
                } as CSSProperties
              }
              className="experience-row experience-row-chip"
            >
              <ExperienceLogo id={experience.id} color={experience.brandColor} size={24} />
              <span className="whitespace-nowrap text-sm font-medium">{experience.company}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Experiences">
      <ol className="experience-list">
        {experiences.map((experience) => {
          const active = experience.id === activeId;
          return (
            <li key={experience.id}>
              <button
                type="button"
                data-experience-nav={experience.id}
                onClick={() => onSelect(experience.id)}
                aria-current={active ? "true" : undefined}
                style={
                  {
                    "--brand": experience.brandColor,
                    "--brand-active": experience.brandActiveColor,
                  } as CSSProperties
                }
                className="experience-row experience-row-card"
              >
                <ExperienceLogo id={experience.id} color={experience.brandColor} size={38} />
                <span className="min-w-0 flex-1 text-left">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[15px] font-semibold tracking-tight">
                      {experience.company}
                    </span>
                    <span className="experience-row-period shrink-0 text-[12px]">
                      {experience.period}
                    </span>
                  </span>
                  <span className="experience-row-summary mt-0.5 block text-[13px] leading-snug">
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
