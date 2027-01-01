import type { ReactNode } from "react";

export function ProcessStep({
  step,
  title,
  children,
}: {
  step?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="my-8 grid gap-3 border-l border-border pl-5 sm:grid-cols-[5rem_1fr] sm:gap-6 sm:border-0 sm:pl-0">
      {step ? (
        <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
          {step}
        </p>
      ) : null}
      <div>
        <h3 className="text-lg font-medium tracking-tight">{title}</h3>
        <div className="mt-2 space-y-3 text-[0.95rem] leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </section>
  );
}
