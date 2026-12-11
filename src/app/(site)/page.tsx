import { HomeFirstScreen } from "@/components/HomeHero";
import Link from "next/link";
import { site } from "@/lib/site";
import { AudienceSection, ProcessSection, ServicesGrid, Testimonials, WhyUs } from "@/components/sections";
import { SectionHeading } from "@/components/ui";
import LiveBlogs from "@/components/LiveBlogs";

export default function Home() {
  return (
    <>
      <HomeFirstScreen />

      <section className="border-y border-black/5 bg-[#f1ebdd] py-8 text-forest-800">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 text-center sm:grid-cols-3 sm:px-6">
          {[
            ["20+ Years", "of financial experience"],
            ["6 Solutions", "Mutual Funds, Bonds, PMS, AIF, Insurance, Tax"],
            ["AMFI Registered", `Mutual Fund Distributor · ${site.arn}`],
          ].map(([a, b]) => (
            <div key={a}>
              <p className="text-2xl font-bold text-gold-600">{a}</p>
              <p className="text-sm text-ink/70">{b}</p>
            </div>
          ))}
        </div>
      </section>

      <ServicesGrid />
      <AudienceSection />

      <ProcessSection />
      <WhyUs />
      <Testimonials />

      {/* Insights */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Market Insights" title="Latest Market Insights" text="Fresh reads on markets, mutual funds and personal finance from MoneyControl, Economic Times and Mint." />
          <div className="mt-12"><LiveBlogs limit={3} /></div>
          <div className="mt-10 text-center">
            <Link href="/insights" className="rounded-full border-2 border-forest-800 px-7 py-3 font-semibold text-forest-800 transition hover:bg-gold-500 hover:text-forest-900">
              View All Insights
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
