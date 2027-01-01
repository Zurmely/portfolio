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
        "my-6 rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm",
        tone === "awaiting"
          ? "bg-muted/50 text-muted-foreground"
          : "bg-muted/70 text-foreground",
      )}
    >
      {title ? <p className="mb-1 font-medium text-foreground">{title}</p> : null}
      <div className="text-muted-foreground">{children}</div>
    </aside>
  );
}
