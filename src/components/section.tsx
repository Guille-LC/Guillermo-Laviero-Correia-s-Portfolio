import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SectionProps = {
  id: string;
  title: string;
  eyebrow?: string;
  /** Link a la página individual de la sección ("Ver más") */
  more?: { href: string; label: string; ariaLabel: string };
  children: ReactNode;
};

export function Section({ id, title, eyebrow, more, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="mx-auto max-w-6xl px-6">
      {/* La línea divisoria va en el contenedor interno para que tenga el ancho del contenido */}
      <div className="border-t border-border py-16">
        <div className="mb-10 flex items-baseline gap-4">
          {eyebrow && (
            // Decorativo: los lectores de pantalla y buscadores leen solo el título
            <span
              aria-hidden="true"
              className="font-mono text-4xl font-bold tracking-tight text-accent sm:text-5xl"
            >
              {eyebrow}
            </span>
          )}
          <h2 id={`${id}-titulo`} className="text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h2>
        </div>
        {children}
        {more && (
          <Link
            href={more.href}
            aria-label={more.ariaLabel}
            className="group mt-10 inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-base font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {more.label}
            <ArrowRight
              className="size-5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </section>
  );
}
