import { ArrowDown } from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pt-16 pb-14 sm:px-8 sm:pt-24 sm:pb-20"
      aria-labelledby="name"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 14%, transparent) 1px, transparent 0)",
          backgroundSize: "22px 22px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% -10%, #000 35%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% -10%, #000 35%, transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-6xl">
        <Badge
          variant="status"
          className="mb-7 px-3 py-1.5 text-[0.8125rem] font-normal tracking-wide"
        >
          <span
            className="status-dot status-dot-live size-1.5 rounded-full"
            aria-hidden="true"
          />
          {site.status}
        </Badge>

        <h1
          id="name"
          className="font-serif text-[clamp(2.75rem,8vw,6.25rem)] leading-[0.95] tracking-[-0.03em] text-balance"
        >
          {site.firstName}{" "}
          <em className="font-serif font-medium italic text-primary">
            {site.lastName}
          </em>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted-foreground text-pretty sm:text-xl">
          {site.tagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <a href="#work">
              Selected work
              <ArrowDown />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={site.github} target="_blank" rel="noreferrer">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
