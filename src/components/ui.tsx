import Link from "next/link";
import type { Service } from "@/lib/site";

export function SectionHeading({ eyebrow, title, text, center = true }: { eyebrow?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="text-sm font-semibold tracking-[0.2em] text-gold-600 uppercase">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-bold text-forest-800 sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-ink/70">{text}</p>}
    </div>
  );
}

export function PageHero({ title, crumb, subtitle }: { title: string; crumb: string; subtitle?: string }) {
  return (
    <section className="border-b border-black/5 bg-[#f1ebdd] bg-[radial-gradient(circle_at_80%_20%,rgba(201,162,74,0.35),transparent_55%)] text-forest-800">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-sm text-ink/60">
          <Link href="/" className="hover:text-gold-600">Home</Link> <span aria-hidden>/</span> {crumb}
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-3xl text-lg text-ink/75">{subtitle}</p>}
      </div>
    </section>
  );
}

export function ServiceIcon({ name, className = "h-8 w-8" }: { name: Service["icon"]; className?: string }) {
  const p = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "mf":
      return <svg {...p}><path d="M3 20h18" /><path d="M6 16v-5M11 16V7M16 16v-8" /><path d="M4 9l5-4 4 3 7-5" /></svg>;
    case "bond":
      return <svg {...p}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h4" /></svg>;
    case "pms":
      return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 12V3M12 12l6.4 4.6" /></svg>;
    case "aif":
      return <svg {...p}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" /></svg>;
    case "insurance":
      return <svg {...p}><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></svg>;
    case "tax":
      return <svg {...p}><path d="M7 3h8l4 4v14H7z" /><path d="M15 3v4h4M10 12h6M10 16h6" /></svg>;
  }
}

export function Check() {
  return (
    <svg aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}
