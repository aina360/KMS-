import Link from "next/link";
import { site, waLink } from "@/lib/site";

/** Silver CTA card that sits fully above the footer on every page (except /contact). */
export default function FooterCta() {
  return (
    <section aria-labelledby="footer-cta" className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-white via-[#f6f0e0] to-[#ecdcae] px-6 py-16 text-center text-forest-800 shadow-[0_30px_70px_-30px_rgba(138,106,34,0.45)] ring-1 ring-gold-500/30 sm:px-14 sm:py-20">
        <span aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-500/25 blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-white/80 blur-3xl" />

        <p className="relative mx-auto inline-flex items-center gap-2 rounded-full border border-gold-500/50 bg-white/70 px-5 py-2 text-xs font-bold tracking-wider text-gold-600 uppercase">
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 text-gold-600" fill="currentColor"><path d="M12 2l2.2 6.3L21 9l-5 4.200L17.500 20 12 16.500 6.500 20 8 13.200 3 9l6.800-.7z" /></svg>
          Get in touch with an AMFI registered distributor
        </p>
        <h2 id="footer-cta" className="relative mx-auto mt-6 max-w-4xl text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
          Ready to Start Your <span className="text-gold-600 italic">Investment</span> <span className="text-gold-600">Journey?</span>
        </h2>
        <p className="relative mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink/75">
          Speak to Krishna Prasad Singh for portfolio support, SIP initiation, or a complimentary consultation — personalised advice, no jargon, no pressure.
        </p>
        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-8 py-4 font-bold text-forest-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-[#d9b866]">
            Book Consultation <span aria-hidden>→</span>
          </a>
          <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-forest-800/30 bg-white/70 px-7 py-4 font-bold transition hover:bg-white">
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 text-gold-600" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1z" /></svg>
            Call {site.phone}
          </a>
          <Link href="/calculators/goal" className="inline-flex items-center gap-2 rounded-full border border-forest-800/30 bg-white/70 px-7 py-4 font-bold transition hover:bg-white">
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 text-gold-600" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" /></svg>
            Explore goal-based investing
          </Link>
        </div>
      </div>
    </section>
  );
}
