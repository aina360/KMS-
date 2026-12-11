import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Login",
  description: "Log in to your KPS Prime Wealth investment account securely on the FundsIndia platform.",
};

function GrowthArt() {
  const bars = [
    { x: 30, h: 70 },
    { x: 85, h: 110 },
    { x: 140, h: 95 },
    { x: 195, h: 150 },
    { x: 250, h: 190 },
    { x: 305, h: 240 },
  ];
  return (
    <svg viewBox="0 0 380 300" className="w-full max-w-md" role="img" aria-label="Chart showing steady investment growth">
      <defs>
        <linearGradient id="gold" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f0d58f" />
          <stop offset="1" stopColor="#b8924a" />
        </linearGradient>
      </defs>
      {[60, 120, 180, 240].map((y) => (<line key={y} x1="10" x2="370" y1={y} y2={y} stroke="#ffffff" strokeOpacity="0.08" />))}
      {bars.map((b, i) => (
        <rect key={b.x} x={b.x} y={270 - b.h} width="38" height={b.h} rx="6" fill="url(#gold)" className="bar-rise" style={{ animationDelay: `${i * 0.12}s` }} />
      ))}
      <path className="line-draw" d="M20 235 C 90 215, 120 190, 170 165 S 270 100, 345 38" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M318 36 L347 36 L347 65" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="345" cy="38" r="6" fill="#00d77a" />
    </svg>
  );
}

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left: growth panel */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-[#08162e] p-12 text-white lg:flex">
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#00d77a]/10 blur-3xl" />
        <Link href="/" aria-label="KPS Prime Wealth – home" className="relative block w-44 overflow-hidden rounded-2xl">
          <Image src="/images/kps-logo.png" alt="KPS Prime Wealth" width={680} height={512} className="h-auto w-full" priority />
        </Link>
        <div className="relative">
          <h2 className="max-w-md text-4xl leading-tight font-bold">Grow your wealth with confidence.</h2>
          <p className="mt-4 max-w-md text-lg text-white/70">Track your mutual funds, SIPs and goals in one place — with 20+ years of advisory experience behind every decision.</p>
          <div className="mt-8"><GrowthArt /></div>
        </div>
        <p className="relative text-sm text-white/50">AMFI Registered Mutual Fund Distributor · {site.arn}</p>
      </section>

      {/* Right: login card */}
      <section className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" aria-label="KPS Prime Wealth – home" className="mb-8 block w-36 overflow-hidden rounded-xl lg:hidden">
            <Image src="/images/kps-logo.png" alt="KPS Prime Wealth" width={680} height={512} className="h-auto w-full" />
          </Link>
          <h1 className="text-3xl font-bold text-forest-800">Welcome back</h1>
          <p className="mt-2 text-ink/70">Log in to view your portfolio, invest and track your goals. Your account is securely managed on our investment platform partner, FundsIndia.</p>

          <a href={site.loginUrl} target="_blank" rel="noopener noreferrer" className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 py-4 text-lg font-semibold text-white transition hover:bg-forest-700">
            Continue to FundsIndia Login <span aria-hidden>↗</span>
          </a>

          <div className="my-6 flex items-center gap-3 text-sm text-ink/50"><span className="h-px flex-1 bg-black/10" />New to KPS Prime Wealth?<span className="h-px flex-1 bg-black/10" /></div>

          <a href={site.signupUrl} target="_blank" rel="noopener noreferrer" className="block w-full rounded-full border-2 border-forest-800 py-3.5 text-center text-lg font-semibold text-forest-800 transition hover:bg-forest-800 hover:text-white">
            Open an Account
          </a>

          <div className="mt-8 rounded-2xl bg-forest-50 p-5 text-sm text-ink/75">
            <p className="font-semibold text-forest-800">Need help logging in?</p>
            <p className="mt-1">
              Call <a className="font-semibold text-forest-800" href={site.phoneHref}>{site.phone}</a> or{" "}
              <a className="font-semibold text-forest-800 underline" href={waLink("Hello KPS Prime Wealth, I need help logging in to my account.")} target="_blank" rel="noopener noreferrer">chat on WhatsApp</a>.
            </p>
          </div>
          <p className="mt-6 text-center text-sm"><Link href="/" className="text-ink/60 hover:text-gold-600">← Back to website</Link></p>
        </div>
      </section>
    </div>
  );
}
