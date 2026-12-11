"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { services, site } from "@/lib/site";
import { calculatorList } from "@/lib/calculators";
import Logo from "./Logo";

type Item = { label: string; href: string; children?: { label: string; href: string }[] };

const items: Item[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title.replace(/ \(.*\)/, ""), href: `/services/${s.slug}` })),
  },
  {
    label: "Calculators",
    href: "/calculators",
    children: calculatorList.map((c) => ({ label: c.label, href: `/calculators/${c.id}` })),
  },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

function DesktopItem({ item, active }: { item: Item; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const color = active ? "text-gold-600" : "text-forest-800 hover:text-gold-600";

  if (!item.children) {
    return (
      <li>
        <Link href={item.href} aria-current={active ? "page" : undefined} className={`block rounded-md px-3 py-2 text-[15px] font-medium whitespace-nowrap transition ${color}`}>
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => { clearTimeout(timer.current); setOpen(true); }}
      onMouseLeave={() => { timer.current = setTimeout(() => setOpen(false), 120); }}
    >
      <div className={`flex items-center rounded-md ${color}`}>
        <Link href={item.href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)} className="py-2 pr-1 pl-3 text-[15px] font-medium whitespace-nowrap">
          {item.label}
        </Link>
        <button type="button" aria-label={`${item.label} menu`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(true)} className="py-2 pr-2 pl-0.5">
          <Chevron open={open} />
        </button>
      </div>
      {open && (
        <ul className="absolute top-full left-0 z-50 mt-1 w-64 overflow-hidden rounded-xl bg-white py-2 shadow-2xl ring-1 ring-black/10">
          {item.children.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={() => setOpen(false)} className="block px-4 py-2.5 text-[15px] text-ink transition hover:bg-forest-50 hover:text-forest-800">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function MobileItem({ item, active, close }: { item: Item; active: boolean; close: () => void }) {
  const [open, setOpen] = useState(false);
  const color = active ? "text-gold-600" : "text-forest-800";
  if (!item.children) {
    return <li><Link href={item.href} onClick={close} className={`block px-4 py-3 font-medium ${color}`}>{item.label}</Link></li>;
  }
  return (
    <li>
      <div className="flex items-center justify-between">
        <Link href={item.href} onClick={close} className={`flex-1 px-4 py-3 font-medium ${color}`}>{item.label}</Link>
        <button type="button" aria-expanded={open} aria-label={`Toggle ${item.label} menu`} onClick={() => setOpen((v) => !v)} className="px-4 py-3 text-forest-800">
          <Chevron open={open} />
        </button>
      </div>
      {open && (
        <ul className="mb-2 ml-4 border-l border-black/15 pl-2">
          {item.children.map((c) => (
            <li key={c.href}><Link href={c.href} onClick={close} className="block px-4 py-2.5 text-[15px] text-ink/80 hover:text-gold-600">{c.label}</Link></li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo priority className="h-14 w-auto sm:h-16" />
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center">
            {items.map((it) => (<DesktopItem key={it.label} item={it} active={isActive(it.href)} />))}
          </ul>
        </nav>
        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/login" className="rounded-full border border-forest-800/40 px-5 py-2 text-sm font-semibold text-forest-800 transition hover:bg-gold-500 hover:text-forest-900">Login</Link>
          <a href={site.signupUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold whitespace-nowrap text-forest-900 transition hover:bg-[#d9b866]">Sign Up</a>
        </div>
        <button
          type="button"
          className="rounded-md p-2 text-forest-800 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="max-h-[75vh] overflow-y-auto border-t border-black/10 bg-white px-2 pb-5 xl:hidden">
          <nav aria-label="Mobile">
            <ul>{items.map((it) => (<MobileItem key={it.label} item={it} active={isActive(it.href)} close={() => setOpen(false)} />))}</ul>
          </nav>
          <div className="mt-3 flex gap-3 px-4">
            <Link href="/login" onClick={() => setOpen(false)} className="flex-1 rounded-full border border-forest-800/40 py-2.5 text-center text-sm font-semibold text-forest-800">Login</Link>
            <a href={site.signupUrl} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-gold-500 py-2.5 text-center text-sm font-semibold text-forest-900">Sign Up</a>
          </div>
        </div>
      )}
    </header>
  );
}
