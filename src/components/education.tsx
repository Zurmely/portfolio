import { GraduationCap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/lib/content";

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      aria-labelledby="education-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-baseline gap-4 sm:mb-10">
          <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            03
          </span>
          <h2
            id="education-title"
            className="font-serif text-3xl tracking-tight sm:text-4xl"
          >
            Education
          </h2>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-7">
            <div className="flex min-w-0 items-start gap-4">
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-serif text-xl tracking-tight sm:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-muted-foreground">
                  <a
                    href={education.href}
                    className="underline decoration-primary/50 decoration-[1.5px] underline-offset-3 transition-craft hover:text-primary"
                  >
                    {education.school}
                  </a>
                </p>
              </div>
            </div>
            <Badge
              variant="outline"
              className="w-fit font-mono text-[0.7rem] tracking-wider"
            >
              BA · Design
            </Badge>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
