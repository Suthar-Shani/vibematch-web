"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";

/** Renders the marketing footer on content routes, keeping /app full-screen. */
export function FooterGate() {
  const pathname = usePathname();
  if (pathname === "/app") {
    return null;
  }
  return <Footer />;
}
