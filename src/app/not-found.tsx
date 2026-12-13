import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-6 py-32">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="text-4xl font-bold tracking-tight">Página no encontrada</h1>
      <p className="text-muted">La página que buscas no existe o fue movida.</p>
      <Link href="/" className="text-accent underline-offset-4 hover:underline">
        Volver al inicio
      </Link>
    </section>
  );
}
