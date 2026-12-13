import { notFound } from "next/navigation";

// Esta ruta solo existe para responder 404: puede renderizarse en cada request (bloqueante)
// en lugar de prerenderizarse, así la 404 sale completa dentro del layout traducido.
export const instant = false;

// Cualquier ruta que no existe bajo /<idioma>/... muestra la 404 traducida de [lng]/not-found.tsx
export default async function CatchAll({ params }: PageProps<"/[lng]/[...rest]">) {
  // Leer params hace la ruta dinámica: el notFound() ocurre en el request, no en el build.
  await params;
  notFound();
}
