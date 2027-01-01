import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Callout({
  title,
  children,
  tone = "note",
}: {
  title?: string;
  children: ReactNode;
  tone?: "note" | "awaiting";
}) {
  return (
    <aside
      className={cn(
        "my-6 rounded-none border px-4 py-3 text-sm leading-relaxed",
        tone === "awaiting"
          ? "border-dashed border-border bg-muted/40 text-muted-foreground"
          : "border-border bg-card text-foreground",
      )}
    >
      {title ? <p className="mb-1 font-medium text-foreground">{title}</p> : null}
      <div className="text-muted-foreground">{children}</div>
    </aside>
  );
}
