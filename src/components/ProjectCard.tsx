import { ArrowUpRight } from "lucide-react";

import { ProjectPreview } from "@/components/previews";
import type { ProjectView } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  layout = "feature",
  className,
}: {
  project: ProjectView;
  layout?: "feature" | "compact";
  className?: string;
}) {
  const tag = project.tags[0] ?? project.role;

  if (layout === "compact") {
    return (
      <a
        href={`/work/${project.slug}/`}
        className={cn(
          "group flex items-center gap-4 rounded-2xl border border-border/50 bg-muted/45 p-3 no-underline transition-colors hover:bg-muted/75",
          className,
        )}
      >
        <div className="h-16 w-[5.5rem] shrink-0 overflow-hidden rounded-xl bg-muted">
          <ProjectPreview preview={project.preview} cover={project.cover} title={project.title} />
        </div>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold tracking-tight text-foreground">
            {project.title}
          </span>
          <span className="mt-0.5 line-clamp-1 block text-sm text-muted-foreground">
            {project.summary}
          </span>
        </span>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
      </a>
    );
  }

  return (
    <a
      href={`/work/${project.slug}/`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-muted/45 p-3 no-underline transition-colors hover:bg-muted/75",
        className,
      )}
    >
      <div className="aspect-[16/10] overflow-hidden rounded-xl bg-muted">
        <ProjectPreview preview={project.preview} cover={project.cover} title={project.title} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-1 pt-3 pb-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] font-semibold tracking-tight text-foreground">{project.title}</h3>
          <Badge variant="secondary" className="rounded-full">
            {tag}
          </Badge>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{project.summary}</p>
      </div>
    </a>
  );
}
