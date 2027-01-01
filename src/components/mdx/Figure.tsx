import type { ReactNode } from "react";

export function Figure({
  caption,
  children,
}: {
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-8 overflow-hidden rounded-none border border-border bg-muted/40">
      <div className="bg-muted/60">{children}</div>
      {caption ? (
        <figcaption className="border-t border-border px-4 py-2.5 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
