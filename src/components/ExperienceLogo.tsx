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
  const wide = id === "ufmg";
  const glyph = size >= 40 ? "size-5" : size >= 32 ? "size-4" : "size-3.5";
  const pad = artwork ? Math.max(3, Math.round(size * (wide ? 0.12 : 0.14))) : 0;
  const width = wide ? Math.round(size * 1.72) : size;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md",
        artwork ? "bg-white shadow-sm ring-1 ring-black/10 dark:ring-white/15" : "text-white shadow-sm",
        className,
      )}
      style={{
        width,
        height: size,
        padding: pad,
        background: artwork ? "#ffffff" : color,
      }}
      aria-hidden="true"
    >
      <ExperienceMark id={id} className={artwork ? "h-full w-full" : glyph} />
    </span>
  );
}
