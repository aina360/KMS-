import Image from "next/image";
import Link from "next/link";
import { disclaimer, nav, site } from "@/lib/site";
import { calculatorList } from "@/lib/calculators";
import Logo from "./Logo";

const products = [
  { label: "Mutual Funds", href: "/services/mutual-funds" },
  { label: "SIP", href: "/calculators/sip" },
  { label: "Bonds", href: "/services/bonds" },
  { label: "PMS", href: "/services/pms" },
  { label: "AIF", href: "/services/aif" },
  { label: "Insurance", href: "/services/insurance" },
  { label: "Income Tax", href: "/services/income-tax" },
];

const icons: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8V6.5c0-.7.3-1 1-1h1.5V3H14c-2.2 0-3.5 1.4-3.5 3.5V8H8.5v2.6h2V21H14v-10.4h2.3L16.7 8z" />,
  Twitter: <path d="M17.8 3h2.9l-6.3 7.2L22 21h-5.8l-4.5-5.9L6.5 21H3.6l6.7-7.7L3 3h5.9l4.1 5.4zm-1 16.3h1.6L7.2 4.6H5.5z" />,
  LinkedIn: <path d="M6.9 8.6H4V20h2.9zM5.4 4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM20 13.5c0-2.6-1.4-4.1-3.5-4.1-1.3 0-2.1.7-2.5 1.3V8.6h-2.9V20h2.9v-6c0-1.5.5-2.6 1.8-2.6s1.5 1.1 1.5 2.6v6H20z" />,
};

export default function Footer() {
  return (
    <footer className="bg-[#f1ebdd] text-sm text-ink/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Our Products */}
        <div className="grid gap-4 border-b border-black/10 py-8 md:grid-cols-[180px_1fr]">
          <h2 className="font-semibold text-forest-800">Our Products</h2>
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {products.map((p, i) => (
              <li key={p.label} className="flex items-center gap-3">
                <Link href={p.href} className="hover:text-gold-600">{p.label}</Link>
                {i < products.length - 1 && <span aria-hidden className="text-black/25">|</span>}
              </li>
            ))}
          </ul>
        </div>

        {/* Calculators */}
        <div className="grid gap-4 border-b border-black/10 py-8 md:grid-cols-[180px_1fr]">
          <h2 className="font-semibold text-forest-800">Calculators</h2>
          <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {calculatorList.map((c) => (
              <li key={c.id}><Link href={`/calculators/${c.id}`} className="hover:text-gold-600">{c.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* About + Quick links */}
        <div className="grid gap-8 border-b border-black/10 py-8 md:grid-cols-[180px_1fr_1fr]">
          <div>
            <h2 className="font-semibold text-forest-800">About KPS Prime Wealth</h2>
            <p className="mt-3 max-w-xs leading-relaxed text-ink/70">
              KPS Prime Wealth is a trusted financial services firm in Kolkata offering mutual funds, bonds, PMS, AIF, insurance and income tax solutions tailored to your goals. Led by Krishna Prasad Singh, with 20+ years of experience.
            </p>
            <p className="mt-3 font-medium text-gold-300">AMFI Registered MFD · {site.arn}</p>
          </div>
          <div className="md:col-span-2 md:grid md:grid-cols-2 md:gap-8">
            <div>
              <h2 className="font-semibold text-forest-800">Quick Links</h2>
              <ul className="mt-3 space-y-2.5">
                {nav.map((n) => (<li key={n.href}><Link href={n.href} className="hover:text-gold-600">{n.label}</Link></li>))}
              </ul>
            </div>
            <div className="mt-8 md:mt-0">
              <h2 className="font-semibold text-forest-800">Head Office</h2>
              <address className="mt-3 not-italic leading-relaxed text-ink/70">
                {site.address.map((l) => (<span key={l} className="block">{l}</span>))}
                <span className="mt-2 block">GSTIN: {site.gstin}</span>
              </address>
              <p className="mt-3"><a className="hover:text-gold-600" href={site.phoneHref}>{site.phone}</a></p>
              <p><a className="hover:text-gold-600" href={`mailto:${site.email}`}>{site.email}</a></p>
              <ul className="mt-3 space-y-2.5">
                <li><Link href="/login" className="hover:text-gold-600">Client Login</Link></li>
                <li><a href={site.signupUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-600">Open an Account</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Logos + social */}
        <div className="flex flex-col items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            <Logo className="h-20 w-auto rounded-xl" />
            <span aria-hidden className="hidden h-8 w-px bg-black/15 sm:block" />
            <div className="flex items-center gap-3">
              <span className="text-xs tracking-wide text-ink/55 uppercase">Powered by</span>
              <a href="https://www.fundsindia.com/" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-3 py-1.5" aria-label="FundsIndia">
                <Image src="/fundsindia-logo.svg" alt="FundsIndia" width={160} height={35} className="h-7 w-auto" />
              </a>
            </div>
          </div>
          <ul className="flex gap-3">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white ring-1 ring-black/10 transition hover:bg-gold-500 hover:text-forest-900">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">{icons[s.label]}</svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Disclaimer box */}
        <div className="mb-8 max-h-40 overflow-y-auto rounded-xl border border-black/15 p-5 text-xs leading-relaxed text-ink/65">
          <p className="mb-2 font-semibold text-forest-800">Disclaimer:</p>
          <p>{disclaimer}</p>
          <p className="mt-2">KPS Prime Wealth is an AMFI Registered Mutual Fund Distributor ({site.arn}). Past performance is not indicative of future returns. Calculators on this website provide illustrative estimates only and are not a guarantee of returns. The information on this website is for general guidance and does not constitute investment, tax or legal advice. Please read all scheme-related documents carefully before investing.</p>
        </div>
      </div>
      <div className="border-t border-black/10 py-5 text-center text-xs text-ink/55">
        © 2026 KPS Prime Wealth. All rights reserved.
      </div>
    </footer>
  );
}
