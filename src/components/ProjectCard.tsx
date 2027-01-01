import { ArrowUpRight } from "lucide-react";

import { ProjectPreview } from "@/components/previews";
import type { ProjectView } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";

export function ProjectCard({ project }: { project: ProjectView }) {
  return (
    <a
      href={`/work/${project.slug}/`}
      className="group block rounded-xl no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="overflow-hidden transition-colors group-hover:border-foreground/20">
        <div className="aspect-[16/8] overflow-hidden border-b border-border bg-muted">
          <ProjectPreview preview={project.preview} cover={project.cover} title={project.title} />
        </div>
        <CardContent className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-3">
            <CardTitle>{project.title}</CardTitle>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
          </div>
          <CardDescription>{project.summary}</CardDescription>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <Badge variant="outline">{project.role}</Badge>
            <Badge variant="secondary">{project.year}</Badge>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
