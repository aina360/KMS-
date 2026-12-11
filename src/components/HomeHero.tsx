import Image from "next/image";
import Link from "next/link";
import { founder, site, waLink } from "@/lib/site";

/**
 * Home first screen: the hero (top half) and the founder intro (bottom half) together fill exactly one
 * viewport below the header on large screens, so the page opens with no scrolling needed.
 * Below `lg` (or on very short screens) the two sections simply stack at their natural height.
 */
export function HomeFirstScreen() {
  return (
    <div className="lg:grid lg:min-h-[max(560px,calc(100svh-114px))] lg:grid-rows-[repeat(2,minmax(min-content,1fr))]">
      <HeroBanner />
      <FounderIntro />
    </div>
  );
}

/**
 * Family photo with the headline card beside it. From `lg` up the photo fills the left of the banner and fades into
 * the ivory behind the card, so all three faces stay visible; on smaller screens it is a band above the card.
 */
function HeroBanner() {
  return (
    <section className="relative isolate min-h-0 overflow-hidden bg-cream lg:flex lg:items-center">
      <div className="relative h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[62%]">
        <Image src="/images/hero-family.jpg" alt="A couple at home talking through their investments with an advisor" fill priority sizes="(min-width:1024px) 62vw, 100vw" className="object-cover object-[50%_15%]" />
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/4 bg-gradient-to-r from-transparent to-cream lg:block" />
      </div>
      <div className="relative mx-auto -mt-10 w-full max-w-7xl px-4 pb-10 sm:px-6 lg:mt-0 lg:py-4">
        <div className="rounded-2xl bg-white/90 p-6 text-forest-800 shadow-2xl ring-1 ring-gold-500/30 backdrop-blur-md sm:p-8 lg:ml-auto lg:w-1/2 lg:px-9 lg:py-[clamp(1.25rem,3.2vh,2.25rem)]">
          <h1 className="text-3xl leading-[1.15] font-bold tracking-tight uppercase sm:text-4xl lg:text-[clamp(1.75rem,4.4vh,2.6rem)]">Confidence. Clarity. Direction.</h1>
          <div aria-hidden className="mt-3 h-1 w-14 rounded-full bg-gold-500" />
          <p className="mt-4 leading-relaxed text-ink/80 lg:mt-3 lg:text-[clamp(0.875rem,1.9vh,1.0625rem)]">
            At KPS Prime Wealth, we help individuals and families grow, protect and manage their wealth through Mutual Funds, Bonds, PMS, AIF, Insurance and Income Tax services — with clear planning direction as your life and goals evolve.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-[clamp(0.9rem,2.4vh,1.5rem)]">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-forest-900 transition hover:bg-[#d9b866] lg:px-4 lg:py-2.5 lg:text-sm xl:px-6 xl:text-[15px]">Book Consultation</a>
            <Link href="/calculators/goal" className="rounded-full border-2 border-forest-800 px-6 py-[10px] font-semibold text-forest-800 transition hover:bg-gold-500 hover:text-forest-900 lg:px-4 lg:py-2 lg:text-sm xl:px-6 xl:text-[15px]">Explore Goal-Based Investing</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const founderFacts = [
  ["20+ years", "in wealth, banking & insurance"],
  ["HSBC, HDFC Life, Bajaj Allianz", "previous experience"],
  ["IIM Calcutta", "Executive Management Program"],
];

/** Short advisor intro: photo beside the key facts only. The full profile lives on /about. */
function FounderIntro() {
  return (
    <section className="flex min-h-0 items-center bg-cream" aria-labelledby="founder-heading">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 py-10 sm:px-6 md:grid-cols-[auto_1fr] md:gap-10 lg:gap-14 lg:py-[clamp(0.6rem,2vh,2rem)]">
        <div className="relative mx-auto aspect-square w-60 overflow-hidden rounded-2xl shadow-xl ring-4 ring-white lg:h-[clamp(220px,35vh,400px)] lg:w-auto">
          <Image src={founder.photo} alt={`${founder.name}, ${founder.role} of ${site.name}`} fill sizes="(min-width:1024px) 400px, 240px" className="object-cover object-top" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase sm:text-sm">Meet your advisor</p>
          <h2 id="founder-heading" className="mt-1 text-3xl leading-tight font-bold text-forest-800 lg:text-[clamp(1.6rem,4.2vh,2.5rem)]">{founder.name}</h2>
          <p className="mt-1 text-ink/75">{founder.role} · <span className="whitespace-nowrap">AMFI {site.arn}</span></p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-[auto_auto_auto] lg:justify-start lg:gap-8 lg:mt-[clamp(0.9rem,2.6vh,1.75rem)]">
            {founderFacts.map(([fact, detail]) => (
              <div key={fact} className="border-l-2 border-gold-500 pl-4">
                <dt className="font-bold text-forest-800">{fact}</dt>
                <dd className="mt-0.5 text-sm text-ink/70">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-[clamp(1rem,3vh,2rem)]">
            <a href={waLink("Hello KPS Prime Wealth, I would like to schedule a meeting with Krishna Prasad Singh.")} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-forest-900 transition hover:bg-[#d9b866] lg:py-2.5">Schedule a meeting</a>
            <Link href="/about" className="rounded-full border-2 border-forest-800 px-6 py-[10px] font-semibold text-forest-800 transition hover:bg-gold-500 hover:text-forest-900 lg:py-2">More About Us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
