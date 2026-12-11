import type { Metadata } from "next";
import { AudienceSection, ProcessSection, ServicesGrid } from "@/components/sections";
import CalcCards from "@/components/CalcCards";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Mutual Funds, Bonds, PMS, AIF, Insurance and Income Tax services from KPS Prime Wealth, Kolkata.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Comprehensive Financial & Wealth Solutions" crumb="Services" subtitle="Smart Financial Solutions for Long-Term Wealth Growth" />
      <ServicesGrid />
      <AudienceSection />
      <ProcessSection />
      <section className="bg-[#ebe4d3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Plan before you invest" title="Investment Calculators" text="Estimate returns, income and goal SIPs with our free calculators." />
          <div className="mt-12"><CalcCards /></div>
        </div>
      </section>
    </>
  );
}
