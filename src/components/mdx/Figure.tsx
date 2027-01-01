import type { ReactNode } from "react";

export function Figure({
  caption,
  children,
}: {
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl bg-muted p-2">
      <div className="overflow-hidden rounded-lg bg-muted">{children}</div>
      {caption ? (
        <figcaption className="px-3 pt-2.5 pb-1.5 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
