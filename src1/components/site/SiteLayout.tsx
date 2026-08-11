import type { ReactNode } from "react";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-36 pb-20 lg:pt-44 lg:pb-24">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="animate-rise mt-6 max-w-4xl text-4xl leading-[1.12] font-semibold tracking-tight text-balance md:text-6xl">
          {title}
        </h1>
        {lead && (
          <p className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {lead}
          </p>
        )}
        <div className="rule-brand mt-12 h-1 w-28 rounded-full" />
      </div>
    </section>
  );
}
