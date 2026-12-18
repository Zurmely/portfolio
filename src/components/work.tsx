import type { JSX } from "react";
import { ArrowUpRight } from "lucide-react";

import {
  CanvasPreview,
  EthicsPreview,
  ZincPreview,
  ZuiPreview,
} from "@/components/work-previews";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { type WorkPreview, work } from "@/lib/content";

const previews: Record<WorkPreview, () => JSX.Element> = {
  canvas: CanvasPreview,
  zinc: ZincPreview,
  ethics: EthicsPreview,
  zui: ZuiPreview,
};

export function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      aria-labelledby="work-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-baseline gap-4 sm:mb-10">
          <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            01
          </span>
          <h2
            id="work-title"
            className="font-serif text-3xl tracking-tight sm:text-4xl"
          >
            Work
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {work.map((item) => {
            const Preview = previews[item.preview];
            return (
              <li key={item.title} className="min-w-0">
                <Card className="group h-full overflow-hidden hover:border-primary/40 hover:shadow-sm">
                  <CardHeader className="overflow-hidden border-b border-border/80">
                    <div className="relative h-[148px] overflow-hidden text-foreground">
                      <Preview />
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <CardTitle>{item.title}</CardTitle>
                      <Badge
                        variant="outline"
                        className="font-mono text-[0.65rem] tracking-widest text-muted-foreground"
                      >
                        {item.index}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.tagline}</p>
                    <CardDescription className="text-[0.9375rem]">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button asChild size="sm">
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.cta}
                        <span className="sr-only">: {item.title}</span>
                        <ArrowUpRight />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
