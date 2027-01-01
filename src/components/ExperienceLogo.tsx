import { ExperienceMark } from "@/components/ExperienceMarks";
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
  const mark = size >= 40 ? "size-5" : size >= 32 ? "size-4" : "size-3.5";
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center text-white shadow-sm", className)}
      style={{
        width: size,
        height: size,
        background: color,
        borderRadius: Math.max(8, Math.round(size * 0.26)),
      }}
      aria-hidden="true"
    >
      <ExperienceMark id={id} className={mark} />
    </span>
  );
}
