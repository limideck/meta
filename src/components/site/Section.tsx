import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  tone = "light",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  tone?: "light" | "surface" | "deep";
}) {
  const toneClass =
    tone === "deep"
      ? "bg-[var(--surface-deep)] text-primary-foreground"
      : tone === "surface"
        ? "bg-surface"
        : "bg-background";

  return (
    <section id={id} className={`${toneClass} scroll-mt-24 py-24 lg:py-32`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {(eyebrow || title || lead) && (
          <div className="max-w-3xl">
            {eyebrow && (
              <p
                className={
                  tone === "deep"
                    ? "inline-flex items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1.5 text-xs font-semibold tracking-widest text-[var(--brand-teal-bright)]"
                    : "eyebrow"
                }
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-6 text-3xl leading-[1.15] font-semibold tracking-tight text-balance md:text-5xl">
                {title}
              </h2>
            )}
            {lead && (
              <p
                className={`mt-6 text-base leading-relaxed md:text-lg ${
                  tone === "deep" ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}
              >
                {lead}
              </p>
            )}
          </div>
        )}
        {children && <div className="mt-14">{children}</div>}
      </div>
    </section>
  );
}
