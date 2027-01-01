import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Mail } from "lucide-react";

import { GitHubMark, LinkedInMark } from "@/components/BrandIcons";

import { ExperienceSection } from "@/components/ExperienceSection";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { ExperienceView, PortfolioData } from "@/components/types";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn, prefersReducedMotion } from "@/lib/utils";
import type { ExperienceId } from "@/lib/schemas";

function setHash(id: ExperienceId) {
  const next = `/#${id}`;
  if (`${window.location.pathname}${window.location.hash}` !== next) {
    history.replaceState(null, "", next);
  }
}

function readHash(ids: ExperienceId[]): ExperienceId | null {
  const value = window.location.hash.replace("#", "") as ExperienceId;
  return ids.includes(value) ? value : null;
}

function ExperienceNav({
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
        className="flex gap-1 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Experiences"
      >
        {experiences.map((experience) => {
          const active = experience.id === activeId;
          return (
            <button
              key={experience.id}
              type="button"
              onClick={() => onSelect(experience.id)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-md border px-3 py-1.5 text-sm transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:text-foreground",
              )}
            >
              {experience.company}
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Experiences" className="relative">
      <ol className="relative space-y-1">
        {experiences.map((experience, index) => {
          const active = experience.id === activeId;
          return (
            <li key={experience.id} className="relative">
              {index < experiences.length - 1 ? (
                <span
                  className="absolute top-5 left-[7px] h-[calc(100%-4px)] w-px bg-border"
                  aria-hidden="true"
                />
              ) : null}
              <button
                type="button"
                onClick={() => onSelect(experience.id)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md px-0 py-2 text-left transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full border",
                    active ? "border-foreground bg-foreground" : "border-muted-foreground/50 bg-background",
                  )}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">{experience.company}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {experience.role} · {experience.dates}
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

export default function PortfolioApp({ site, experiences, projects }: PortfolioData) {
  const ids = useMemo(() => experiences.map((experience) => experience.id), [experiences]);
  const [activeId, setActiveId] = useState<ExperienceId>(ids[0] ?? "inter");
  const programmatic = useRef(false);
  const programTimer = useRef<number | null>(null);

  const projectsByExperience = useMemo(() => {
    return experiences.map((experience) => ({
      experience,
      projects: projects
        .filter((project) => project.experience === experience.id)
        .sort((a, b) => a.order - b.order),
    }));
  }, [experiences, projects]);

  const syncFromScroll = useCallback(() => {
    if (programmatic.current) return;
    const line = window.scrollY + Math.min(160, window.innerHeight * 0.22);
    let current = ids[0] ?? "inter";
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= line) current = id;
    }
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12;
    if (atBottom) current = ids[ids.length - 1] ?? current;
    setActiveId(current);
    setHash(current);
  }, [ids]);

  const select = useCallback(
    (id: ExperienceId) => {
      const el = document.getElementById(id);
      if (!el) return;
      programmatic.current = true;
      setActiveId(id);
      setHash(id);
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      if (programTimer.current) window.clearTimeout(programTimer.current);
      const done = () => {
        programmatic.current = false;
        window.removeEventListener("scrollend", done);
      };
      window.addEventListener("scrollend", done, { once: true });
      programTimer.current = window.setTimeout(done, prefersReducedMotion() ? 80 : 900);
    },
    [],
  );

  useEffect(() => {
    const hashed = readHash(ids);
    if (hashed) {
      setActiveId(hashed);
      requestAnimationFrame(() => {
        document.getElementById(hashed)?.scrollIntoView({ behavior: "auto", block: "start" });
      });
    } else {
      setHash(activeId);
    }

    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("resize", syncFromScroll);
    syncFromScroll();
    return () => {
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("resize", syncFromScroll);
      if (programTimer.current) window.clearTimeout(programTimer.current);
    };
    // Mount-only: hash restore and scroll listeners.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const socials = [
    { href: site.linkedin, label: "LinkedIn", icon: LinkedInMark },
    { href: site.github, label: "GitHub", icon: GitHubMark },
    { href: `mailto:${site.email}`, label: "Email", icon: Mail },
  ];

  return (
    <TooltipProvider>
      <a
        href="#inter"
        className="bg-foreground text-background sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:px-4 focus:py-2"
      >
        Skip to work
      </a>
      <div className="lg:grid lg:grid-cols-[minmax(280px,28%)_1fr] lg:items-start">
        <aside className="border-b border-border lg:sticky lg:top-0 lg:h-dvh lg:max-w-[380px] lg:overflow-y-auto lg:border-r lg:border-b-0">
          <div className="flex h-full flex-col gap-8 px-5 py-6 sm:px-8 lg:px-7 lg:py-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  {site.role}
                </p>
                <h1 className="mt-2 text-3xl font-medium tracking-tight">{site.name}</h1>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {site.bio}
                </p>
              </div>
              <ThemeToggle />
            </div>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <Tooltip key={social.label}>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" asChild>
                      <a href={social.href} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                        <social.icon className="size-3.5" />
                        {social.label}
                      </a>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{social.href.replace("mailto:", "")}</TooltipContent>
                </Tooltip>
              ))}
            </div>
            <div className="hidden lg:block">
              <Separator className="mb-5" />
              <ExperienceNav
                experiences={experiences}
                activeId={activeId}
                onSelect={select}
                orientation="vertical"
              />
            </div>
          </div>
        </aside>

        <div className="sticky top-0 z-30 border-b border-border bg-background/90 px-5 py-3 backdrop-blur-md sm:px-8 lg:hidden">
          <ExperienceNav
            experiences={experiences}
            activeId={activeId}
            onSelect={select}
            orientation="horizontal"
          />
        </div>

        <main className="min-w-0 px-5 sm:px-8 lg:px-10">
          {projectsByExperience.map(({ experience, projects: items }) => (
            <ExperienceSection key={experience.id} experience={experience} projects={items} />
          ))}
        </main>
      </div>
    </TooltipProvider>
  );
}
