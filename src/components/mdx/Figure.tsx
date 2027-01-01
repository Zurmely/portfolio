import type { ReactNode } from "react";

export function Figure({
  caption,
  children,
}: {
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl bg-muted/50 p-2 shadow-sm">
      <div className="overflow-hidden rounded-lg bg-muted/80">{children}</div>
      {caption ? (
        <figcaption className="px-3 pt-2.5 pb-1.5 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
