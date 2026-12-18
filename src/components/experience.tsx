import { experience } from "@/lib/content";
import { cn } from "@/lib/utils";

function highlightMetrics(text: string) {
  const parts = text.split(/(4000\+ members|R\$ 240\.000,00\+)/g);
  return parts.map((part, i) => {
    if (part === "4000+ members" || part === "R$ 240.000,00+") {
      return (
        <mark
          key={`${part}-${i}`}
          className="rounded-sm bg-accent px-1 py-0.5 font-medium text-accent-foreground"
        >
          {part}
        </mark>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-baseline gap-4 sm:mb-10">
          <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            02
          </span>
          <h2
            id="experience-title"
            className="font-serif text-3xl tracking-tight sm:text-4xl"
          >
            Experience
          </h2>
        </div>

        <ol className="relative">
          {experience.map((role, index) => (
            <li
              key={`${role.role}-${role.dates}`}
              className={cn(
                "relative grid gap-3 pb-10 last:pb-0 sm:grid-cols-[15rem_1fr] sm:gap-x-10",
                "pl-7 sm:pl-0",
              )}
            >
              <span
                className={cn(
                  "absolute top-1.5 left-0 size-2.5 rounded-full border-2 sm:left-[15rem] sm:-translate-x-1/2",
                  role.current
                    ? "status-dot status-dot-live border-primary bg-primary"
                    : "border-muted-foreground/40 bg-background",
                )}
                aria-hidden="true"
              />
              {index < experience.length - 1 ? (
                <span
                  className="absolute top-5 bottom-0 left-[4.5px] w-px bg-border sm:left-[15rem] sm:-translate-x-1/2"
                  aria-hidden="true"
                />
              ) : null}

              <p
                className={cn(
                  "pr-4 font-mono text-xs tracking-tight text-muted-foreground tabular-nums sm:pt-0.5 sm:pr-5",
                  role.current && "text-primary",
                )}
              >
                {role.dates}
              </p>

              <div className="min-w-0">
                <h3 className="text-lg leading-snug font-medium tracking-tight">
                  {role.role},{" "}
                  {"companyHref" in role && role.companyHref ? (
                    <a
                      href={role.companyHref}
                      className="underline decoration-primary/50 decoration-[1.5px] underline-offset-3 transition-craft hover:text-primary"
                    >
                      {role.company}
                    </a>
                  ) : (
                    role.company
                  )}
                  {"note" in role && role.note ? (
                    <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                      {role.note}
                    </span>
                  ) : null}
                </h3>
                <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-muted-foreground">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span
                        className="shrink-0 text-muted-foreground/60"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span className="min-w-0">{highlightMetrics(bullet)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
