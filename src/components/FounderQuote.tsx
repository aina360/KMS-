import Image from "next/image";
import { founder, site } from "@/lib/site";
import Reveal from "./Reveal";

/** Centred "From Our Founder" quote, shown just above the footer CTA on the About page. */
export default function FounderQuote() {
  return (
    <section aria-labelledby="founder-quote" className="bg-cream py-16 sm:py-24">
      <Reveal>
        <figure className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 id="founder-quote" className="text-sm font-semibold tracking-[0.2em] text-gold-600 uppercase">From Our Founder</h2>
          <svg aria-hidden viewBox="0 0 24 24" className="mx-auto mt-6 h-14 w-14 text-gold-500" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
            <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
          </svg>
          <blockquote className="mt-6 text-xl leading-relaxed font-medium text-balance text-forest-800 sm:text-2xl sm:leading-relaxed lg:text-[1.75rem] lg:leading-[1.6]">
            <p>“{founder.quote}”</p>
          </blockquote>
          <figcaption className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 sm:text-left">
            <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-gold-500 ring-offset-2 ring-offset-cream">
              <Image src={founder.photo} alt="" fill sizes="80px" className="object-cover object-top" />
            </span>
            <span>
              <span className="block text-lg font-bold text-forest-800">{founder.name}</span>
              <span className="block text-ink/75">{founder.role}, {site.name}</span>
              <span className="block text-sm text-ink/65">AMFI {site.arn} · {founder.experience}</span>
            </span>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
