import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-cream-deep">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 size-80 rounded-full bg-sage/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-1/3 size-80 rounded-full bg-caramel/20 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="eyebrow animate-rise text-caramel-deep">{eyebrow}</p>
        <h1
          className="animate-rise mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "90ms" }}
        >
          {title}
        </h1>
        {children ? (
          <p
            className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "180ms" }}
          >
            {children}
          </p>
        ) : null}
      </div>
    </section>
  );
}
