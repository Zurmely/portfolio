import { ArrowUpRight } from "lucide-react";

import { ExperienceLogo } from "@/components/ExperienceLogo";
import { ProjectCard } from "@/components/ProjectCard";
import type { ExperienceView, ProjectView } from "@/components/types";
import { hostLabel } from "@/lib/utils";

function ProjectBento({ projects }: { projects: ProjectView[] }) {
  if (projects.length <= 1) {
    return (
      <div>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} layout="feature" />
        ))}
      </div>
    );
  }

  if (projects.length === 2) {
    return (
      <div className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-7">
          <ProjectCard key={projects[0].slug} project={projects[0]} layout="feature" />
        </div>
        <div className="md:col-span-5">
          <ProjectCard key={projects[1].slug} project={projects[1]} layout="feature" />
        </div>
      </div>
    );
  }

  const [first, second, ...rest] = projects;
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <ProjectCard key={first.slug} project={first} layout="feature" />
        <ProjectCard key={second.slug} project={second} layout="feature" />
      </div>
      <div className="grid gap-3">
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} layout="compact" />
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection({
  experience,
  projects,
}: {
  experience: ExperienceView;
  projects: ProjectView[];
}) {
  const host = hostLabel(experience.companyHref);

  return (
    <section
      id={experience.id}
      data-experience={experience.id}
      className="scroll-mt-20 lg:scroll-mt-6"
      aria-labelledby={`${experience.id}-title`}
    >
      <div className="rounded-3xl border border-border/60 bg-card p-6 lg:p-7">
        <header className="mb-5 flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <ExperienceLogo id={experience.id} color={experience.brandColor} size={44} />
            <div className="min-w-0">
              <h2 id={`${experience.id}-title`} className="text-xl font-semibold tracking-tight">
                {experience.company}
              </h2>
              <p className="text-sm text-muted-foreground">
                {experience.role} · {experience.dates}
              </p>
            </div>
          </div>
          {experience.companyHref && host ? (
            <a
              href={experience.companyHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground no-underline transition-colors hover:text-foreground"
            >
              {host}
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
        </header>
        <ProjectBento projects={projects} />
      </div>
    </section>
  );
}
