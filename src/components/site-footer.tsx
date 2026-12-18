import { ArrowUp } from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted-foreground">
          <p>© Gabriel Zurmely</p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href={site.github} target="_blank" rel="noreferrer">
                <GitHubIcon className="size-4" />
                GitHub
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="#top">
                Back to top
                <ArrowUp />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
