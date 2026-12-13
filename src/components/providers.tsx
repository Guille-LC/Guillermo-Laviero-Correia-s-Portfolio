"use client";

import type { ReactNode } from "react";
import { CookiesProvider } from "react-cookie";

export function Providers({ children }: { children: ReactNode }) {
  return <CookiesProvider defaultSetOptions={{ path: "/" }}>{children}</CookiesProvider>;
}
