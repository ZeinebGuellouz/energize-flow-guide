import { ReactNode } from "react";

export const LegalSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-xl md:text-2xl font-black mb-3">{title}</h2>
    <div className="space-y-2 text-sm md:text-base text-muted-foreground leading-relaxed">{children}</div>
  </section>
);
