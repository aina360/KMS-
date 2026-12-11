import Link from "next/link";
import { team } from "@/lib/site";
import Reveal from "./Reveal";
import { SectionHeading } from "./ui";

export function TeamSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Team" title="The people behind your plan" text="A dedicated team supporting Krishna Prasad Singh in investments, insurance and tax." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.role} delay={i * 90}>
              <div className="group h-full overflow-hidden rounded-3xl border border-black/10 bg-white text-center transition hover:-translate-y-1.5 hover:shadow-xl">
                <div className="relative flex aspect-[4/4.2] items-end justify-center overflow-hidden bg-gradient-to-b from-forest-100 to-cream">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={m.name ?? m.role} className="h-full w-full object-cover" />
                  ) : (
                    <svg aria-hidden viewBox="0 0 120 120" className="h-[85%] w-[85%] text-forest-800/25 transition group-hover:text-forest-800/40" fill="currentColor">
                      <circle cx="60" cy="40" r="22" />
                      <path d="M12 120c0-28 21-48 48-48s48 20 48 48z" />
                    </svg>
                  )}
                  {!m.photo && <span className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-forest-800">Photo coming soon</span>}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-forest-800">{m.name ?? "Team member"}</h3>
                  <p className="mt-1 text-sm font-semibold text-gold-600">{m.role}</p>
                  <p className="mt-2 text-sm text-ink/65">{m.focus}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const pillars = [
  {
    id: "purpose",
    tag: "Our Purpose",
    title: "Why we exist",
    text: "To empower individuals and families with smart financial solutions that create long-term wealth, security, and financial confidence.",
    d: "M12 21s-7-4.500-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.500-9 9-9 9z",
    style: "bg-white text-ink",
    iconBg: "bg-forest-50 text-forest-800",
    head: "text-forest-800",
  },
  {
    id: "mission",
    tag: "Our Mission",
    title: "What we do every day",
    text: "To deliver trusted and personalized financial solutions that help individuals and families achieve long-term wealth growth, financial security, and confident investment decisions.",
    d: "M12 3l2.600 6.100L21 10l-5 4.500L17.500 21 12 17.500 6.500 21 8 14.500 3 10l6.400-.9z",
    style: "bg-[#f1ebdd] text-ink ring-1 ring-gold-500/30",
    iconBg: "bg-white text-gold-600",
    head: "text-forest-800",
  },
  {
    id: "vision",
    tag: "Our Vision",
    title: "Where we are headed",
    text: "To become a trusted wealth management platform known for integrity, financial excellence, and long-term value creation for every client.",
    d: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    style: "bg-cream text-ink",
    iconBg: "bg-white text-gold-600",
    head: "text-forest-800",
  },
];

export function PurposeCards() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="What drives us" title="Our Purpose, Mission & Vision" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <article id={p.id} className={`group relative h-full scroll-mt-32 overflow-hidden rounded-3xl border border-black/10 p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${p.style}`}>
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition group-hover:rotate-6 group-hover:scale-110 ${p.iconBg}`}>
                  <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={p.d} /></svg>
                </span>
                <p className="mt-6 text-xs font-semibold tracking-[0.2em] uppercase opacity-70">{p.tag}</p>
                <h3 className={`mt-1 text-2xl font-bold ${p.head}`}>{p.title}</h3>
                <p className="mt-4 leading-relaxed opacity-85">{p.text}</p>
                <span aria-hidden className="absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-gold-500/15 transition duration-500 group-hover:scale-150" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatWeDo() {
  const items = [
    ["Smart Investment Planning", "Personalized investment strategies designed to grow your wealth and achieve your long-term financial goals securely.", "/services/mutual-funds"],
    ["Trusted Financial Guidance", "Expert solutions that help you make confident decisions for savings, investments, insurance, and tax planning.", "/services"],
    ["Complete Wealth Management", "From Mutual Funds to Insurance and Tax Services — complete financial solutions under one trusted platform.", "/services"],
  ];
  return (
    <section className="bg-forest-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="About KPS Prime Wealth" title="Helping You Build A Secure Financial Future" text="We specialize in Mutual Funds, Bonds, PMS, AIF, Insurance, and Income Tax services designed to help individuals and families achieve long-term financial stability." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(([t, d, href], i) => (
            <Reveal key={t} delay={i * 100}>
              <Link href={href} className="group block h-full rounded-3xl bg-white p-8 transition hover:-translate-y-1.5 hover:shadow-xl">
                <span className="font-bold text-gold-500/60">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold text-forest-800">{t}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{d}</p>
                <span className="mt-5 inline-block font-semibold text-gold-600">Explore <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
