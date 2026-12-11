import Image from "next/image";
import Link from "next/link";
import { audiences, insights, services, steps, testimonials } from "@/lib/site";
import { Check, SectionHeading, ServiceIcon } from "./ui";

export function ServicesGrid() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Services" title="Comprehensive Financial & Wealth Solutions" text="Smart financial solutions for long-term wealth growth — all under one trusted roof." />
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group relative flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-gold-500 hover:shadow-2xl">
              <span aria-hidden className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-gold-500/10 transition duration-500 group-hover:scale-150 group-hover:bg-gold-500/20" />
              <span aria-hidden className="absolute top-6 right-7 text-5xl font-black text-forest-800/[0.07]">0{i + 1}</span>
              <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-800 to-forest-700 text-gold-300 shadow-lg transition group-hover:rotate-3 group-hover:scale-110">
                <ServiceIcon name={s.icon} className="h-8 w-8" />
              </span>
              <h3 className="relative mt-6 text-2xl font-bold text-forest-800">{s.title}</h3>
              <p className="relative mt-3 leading-relaxed text-ink/70">{s.short}</p>
              <ul className="relative mt-5 space-y-2 text-sm text-ink/75">
                {s.points.slice(0, 3).map((p) => (
                  <li key={p} className="flex gap-2"><Check />{p}</li>
                ))}
              </ul>
              <span className="relative mt-auto inline-flex items-center gap-2 pt-6 font-bold text-forest-800">
                <span className="rounded-full bg-forest-50 px-5 py-2 transition group-hover:bg-forest-800 group-hover:text-white">Explore {s.title.replace(/ \(.*\)/, "")} <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section className="bg-forest-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Who We Help" title="Achieve Your Life Goals with Personal Financial Coaching" text="Smart financial solutions for every goal and every stage of life." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-forest-800">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Smart Wealth Planning" title="Our Simple 4-Step Approach" text="We help you grow, protect, and manage your wealth with strategies designed for long-term success." />
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-black/10 p-7">
              <span className="text-5xl font-bold text-gold-500/40">{s.n}</span>
              <h3 className="mt-2 text-lg font-bold text-forest-800">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WhyUs() {
  const items = [
    "Over 20 years of expertise in banking, investments, insurance and wealth management",
    "Personalized strategies tailored to your goals, horizon and risk profile",
    "Transparent, jargon-free and pressure-free guidance",
    "Mutual Funds, Bonds, PMS, AIF, Insurance and Tax — under one roof",
    "AMFI Registered Mutual Fund Distributor",
    "Honest guidance and consistent support for lasting relationships",
  ];
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Why Choose Us" title="Trusted guidance backed by experience and transparency" />
        <ul className="mx-auto mt-10 grid max-w-5xl gap-x-12 gap-y-5 md:grid-cols-2">
          {items.map((i) => (
            <li key={i} className="flex gap-3 text-lg text-ink/80"><Check />{i}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  const initials = t.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/, "").slice(0, 2).toUpperCase();
  return (
    <figure className="flex w-[340px] shrink-0 flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 sm:w-[420px]">
      <blockquote className="text-[15px] leading-relaxed text-ink/80">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-100 text-sm font-semibold text-forest-800">{initials}</span>
          <span className="text-sm font-semibold text-ink">{t.name}</span>
        </span>
        <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-medium text-forest-800">{t.tag}</span>
      </figcaption>
    </figure>
  );
}

function MarqueeRow({ items, reverse }: { items: typeof testimonials; reverse?: boolean }) {
  return (
    <div className="marquee-mask group overflow-hidden">
      <div className={`marquee-track flex w-max gap-6 ${reverse ? "marquee-reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-6" aria-hidden={copy === 1 ? true : undefined}>
            {items.map((t) => (<TestimonialCard key={t.name + copy} t={t} />))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const rowA = testimonials.slice(0, 3);
  const rowB = testimonials.slice(3);
  return (
    <section className="bg-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Client Testimonials" title="And it’s not just us saying this" text="Real feedback from clients building long-term wealth with KPS Prime Wealth." />
      </div>
      <div className="mt-12 space-y-6">
        <MarqueeRow items={[...rowA, ...rowB]} />
        <MarqueeRow items={[...rowB, ...rowA]} reverse />
      </div>
    </section>
  );
}

export function InsightsGrid({ limit }: { limit?: number }) {
  const list = limit ? insights.slice(0, limit) : insights;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <article key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:shadow-xl">
          <div className="relative aspect-[16/9] bg-forest-800">
            <Image src={p.img} alt="" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="text-xs font-semibold tracking-wider text-gold-600 uppercase">Investment & Financial Services · {p.date}</p>
            <h3 className="mt-2 text-xl font-bold text-forest-800">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{p.excerpt}</p>
            <Link href="/contact" className="mt-4 font-semibold text-gold-600">Talk to our advisor →</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
