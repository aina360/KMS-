"use client";

import { usePathname } from "next/navigation";

/** Hides the footer CTA on pages that have their own primary call to action (the contact page). */
export default function FooterCtaGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;
  return <>{children}</>;
}
