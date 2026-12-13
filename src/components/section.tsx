import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function Section({ id, title, eyebrow, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="mx-auto max-w-5xl px-6 py-20">
      {eyebrow && (
        <p className="mb-2 font-mono text-sm text-accent">{eyebrow}</p>
      )}
      <h2 id={`${id}-titulo`} className="mb-10 text-3xl font-bold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}
