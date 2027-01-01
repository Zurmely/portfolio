import { ProjectCard } from "@/components/ProjectCard";
import type { ExperienceView, ProjectView } from "@/components/types";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection({
  experience,
  projects,
}: {
  experience: ExperienceView;
  projects: ProjectView[];
}) {
  return (
    <section
      id={experience.id}
      data-experience={experience.id}
      className="scroll-mt-20 space-y-6 border-b border-border py-10 last:border-b-0 lg:scroll-mt-8 lg:py-14"
      aria-labelledby={`${experience.id}-title`}
    >
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {experience.current ? <Badge>Current</Badge> : null}
          <p className="font-mono text-xs tracking-wide text-muted-foreground">{experience.dates}</p>
        </div>
        <div>
          <h2 id={`${experience.id}-title`} className="text-2xl font-medium tracking-tight">
            {experience.companyHref ? (
              <a
                href={experience.companyHref}
                className="underline-offset-4 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                {experience.company}
              </a>
            ) : (
              experience.company
            )}
            {experience.note ? (
              <span className="ml-2 text-sm font-normal text-muted-foreground">{experience.note}</span>
            ) : null}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{experience.roleProgression}</p>
        </div>
        <p className="max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
          {experience.summary}
        </p>
      </header>
      <ul className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
