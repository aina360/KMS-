import Image from "next/image";
import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { existsSync } from "node:fs";
import { join } from "node:path";
import HeroBackdrop from "./HeroBackdrop";

/** Drop a bright photo at public/images/hero-bg.jpg and it replaces the illustrated backdrop automatically. */
const hasHeroPhoto = existsSync(join(process.cwd(), "public", "images", "hero-bg.jpg"));

/**
 * Home first screen: the hero (top half) and the founder intro (bottom half) together fill exactly one
 * viewport below the header on large screens, so the page opens with no scrolling needed.
 * Below `lg` (or on very short screens) the two sections simply stack at their natural height.
 */
export function HomeFirstScreen() {
  return (
    <div className="lg:grid lg:min-h-[max(600px,calc(100svh-118px))] lg:grid-rows-[repeat(2,minmax(min-content,1fr))]">
      <HeroBanner />
      <FounderIntro />
    </div>
  );
}

function HeroBanner() {
  return (
    <section className="relative isolate flex min-h-0 items-center overflow-hidden">
      {hasHeroPhoto ? (
        <>
          <Image src="/images/hero-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/30 to-white/10" />
        </>
      ) : (
        <HeroBackdrop />
      )}
      <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-4">
        <div className="grid items-center gap-6 rounded-2xl bg-white/85 p-6 text-forest-800 shadow-2xl ring-1 ring-gold-500/30 backdrop-blur-md sm:p-8 lg:gap-10 lg:py-[clamp(1rem,3.5vh,2.5rem)] md:grid-cols-[clamp(150px,22vh,240px)_1fr]">
          <div className="mx-auto w-36 md:w-full">
            <Image src="/images/kps-logo-light.png" alt="KPS Prime Wealth – Wealth, Trust, Growth" width={680} height={512} priority className="h-auto w-full" />
          </div>
          <div>
            <h1 className="text-3xl leading-tight font-bold tracking-tight uppercase sm:text-4xl lg:text-[clamp(1.6rem,4.4vh,2.75rem)]">Confidence. Clarity. Direction.</h1>
            <p className="mt-3 leading-relaxed text-ink/80 lg:text-[clamp(0.85rem,2vh,1.05rem)]">
              At KPS Prime Wealth, we help individuals and families grow, protect and manage their wealth through Mutual Funds, Bonds, PMS, AIF, Insurance and Income Tax services — with clear planning direction as your life and goals evolve.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-forest-900 transition hover:bg-[#d9b866]">Book Consultation</a>
              <Link href="/calculators/goal" className="rounded-full border-2 border-forest-800 px-6 py-[10px] font-semibold text-forest-800 transition hover:bg-gold-500 hover:text-forest-900">Explore Goal-Based Investing</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FounderIntro() {
  return (
    <section className="flex min-h-0 items-center bg-cream" aria-labelledby="founder-heading">
      <div className="mx-auto grid h-full w-full max-w-6xl items-center gap-6 px-4 py-10 sm:px-6 md:grid-cols-[auto_1fr] lg:gap-12 lg:py-[clamp(1rem,3vh,2rem)]">
        <div className="relative mx-auto aspect-[4/5] w-56 overflow-hidden rounded-2xl shadow-xl ring-4 ring-white md:w-auto md:max-h-full md:min-h-0 lg:h-[clamp(220px,36vh,400px)]">
          <Image src="/images/founder.png" alt="Krishna Prasad Singh, Founder & Managing Partner of KPS Prime Wealth" fill sizes="(min-width:768px) 300px, 224px" className="object-cover object-[center_20%]" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase sm:text-sm">Meet your advisor</p>
          <h2 id="founder-heading" className="mt-1 text-3xl font-bold text-forest-800 lg:text-[clamp(1.4rem,3.8vh,2.25rem)]">Krishna Prasad Singh</h2>
          <p className="font-medium text-ink/70 lg:text-[clamp(0.85rem,1.9vh,1rem)]">Founder & Managing Partner, KPS Prime Wealth</p>
          <div className="my-2 h-0.5 w-14 bg-gold-500" />
          <p className="max-w-3xl leading-relaxed text-ink/80 lg:text-[clamp(0.8rem,1.8vh,1rem)]">
            Over 20 years in wealth management, banking, insurance and investment planning — with HSBC, HDFC Life and Bajaj Allianz — and an Executive Management Program from IIM Calcutta. Krishna helps clients grow wealth through personalised strategies, transparency and trusted relationships.
          </p>
          <p className="mt-3 text-sm text-ink/70 lg:text-[clamp(0.8rem,1.8vh,0.95rem)]">
            <a href={site.phoneHref} className="font-semibold text-forest-800 hover:text-gold-600">{site.phone}</a>
            <span aria-hidden> · </span>
            <a href={`mailto:${site.email}`} className="font-semibold break-all text-forest-800 hover:text-gold-600">{site.email}</a>
            <span className="block">AMFI Registered Mutual Fund Distributor · {site.arn}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a href={waLink("Hello KPS Prime Wealth, I would like to schedule a meeting with Krishna Prasad Singh.")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-forest-900 transition hover:bg-[#d9b866]">Schedule a meeting</a>
            <Link href="/about" className="rounded-full border-2 border-forest-800 px-6 py-[10px] font-semibold text-forest-800 transition hover:bg-gold-500 hover:text-forest-900">More About Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
