import type { Metadata } from "next";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

// not-found no recibe params: el contenido (Client Component) lee el idioma de la URL.
export default function NotFound() {
  return <NotFoundContent />;
}
