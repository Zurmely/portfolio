import { Moon, Sun } from "lucide-react";

import { GitHubIcon } from "@/components/github-icon";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTheme } from "@/hooks/use-theme";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
] as const;

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border/70",
        "bg-[var(--header)] backdrop-blur-xl backdrop-saturate-150",
        "pt-[env(safe-area-inset-top)]",
      )}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-14 items-center justify-between gap-3 sm:h-16">
          <a
            href="#top"
            className="shrink-0 font-serif text-lg tracking-tight text-foreground no-underline"
            aria-label="Gabriel Zurmely — back to top"
          >
            GZ
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Page">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex h-10 items-center rounded-full px-3 text-sm text-muted-foreground no-underline transition-craft hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-craft hover:bg-secondary"
                >
                  <GitHubIcon className="size-4" />
                </a>
              </TooltipTrigger>
              <TooltipContent>GitHub</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${nextTheme} mode`}
                >
                  {theme === "dark" ? <Sun /> : <Moon />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <nav
          className="flex items-center justify-center gap-1 pb-2.5 md:hidden"
          aria-label="Page"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-10 items-center rounded-full px-3 text-sm text-muted-foreground no-underline transition-craft hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
