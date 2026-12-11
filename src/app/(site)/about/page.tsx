import type { Metadata } from "next";
import AdvisorTabs from "@/components/AdvisorTabs";
import FounderQuote from "@/components/FounderQuote";
import { PurposeCards, TeamSection, WhatWeDo } from "@/components/AboutSections";
import { Testimonials, WhyUs } from "@/components/sections";
import { PageHero } from "@/components/ui";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet Krishna Prasad Singh, Founder & Managing Partner of KPS Prime Wealth — 20+ years in wealth management, banking and insurance.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Leading with Experience, Trust & Financial Excellence" crumb="About Us" subtitle={`AMFI Registered Mutual Fund Distributor: ${site.arn}`} />
      <AdvisorTabs />
      <TeamSection />
      <PurposeCards />
      <WhatWeDo />
      <WhyUs />
      <Testimonials />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-forest-800 sm:text-4xl">Your Questions Answered</h2>
          <div className="mt-10 divide-y divide-black/10 rounded-2xl border border-black/10">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-forest-800">
                  {f.q}
                  <span aria-hidden className="text-2xl text-gold-600 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FounderQuote />
    </>
  );
}
