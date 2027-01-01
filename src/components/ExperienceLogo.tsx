import { artworkExperienceIds, ExperienceMark } from "@/components/ExperienceMarks";
import { cn } from "@/lib/utils";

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
  const artwork = artworkExperienceIds.has(id);
  const pad = Math.max(3, Math.round(size * 0.14));

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-none",
        artwork ? "bg-white shadow-sm ring-1 ring-black/10 dark:ring-white/15" : "text-white shadow-sm",
        className,
      )}
      style={{
        width: size,
        height: size,
        aspectRatio: "1 / 1",
        padding: pad,
        background: artwork ? "#ffffff" : color,
      }}
      aria-hidden="true"
    >
      <ExperienceMark id={id} className="h-full w-full object-contain" />
    </span>
  );
}
