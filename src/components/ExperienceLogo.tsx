import { artworkExperienceIds, ExperienceMark } from "@/components/ExperienceMarks";
import { cn } from "@/lib/utils";

/** Solid Inter orange for the logo tile (distinct from experience card tints). */
const INTER_TILE = "#FF7A00";

export function ExperienceLogo({
  id,
  color,
  size = 40,
  className,
}: {
  id: string;
  color: string;
  size?: number;
  className?: string;
}) {
  const isInter = id === "inter";
  const artwork = artworkExperienceIds.has(id);
  const pad = Math.max(3, Math.round(size * 0.14));
  const background = isInter ? INTER_TILE : artwork ? "#ffffff" : color;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg",
        isInter
          ? "experience-logo-inter"
          : artwork
            ? "bg-white shadow-sm ring-1 ring-black/10 dark:ring-white/15"
            : "text-white shadow-sm",
        className,
      )}
      style={{
        width: size,
        height: size,
        aspectRatio: "1 / 1",
        padding: pad,
        background,
      }}
      aria-hidden="true"
    >
      <ExperienceMark id={id} className="h-full w-full object-contain" />
    </span>
  );
}
