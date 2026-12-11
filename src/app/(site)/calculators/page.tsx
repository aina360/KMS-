import type { Metadata } from "next";
import CalcCards from "@/components/CalcCards";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Investment Calculators",
  description: "SIP, lumpsum, step-up SIP, SWP, CAGR, PPF, FD and goal planning calculators from KPS Prime Wealth.",
};

export default function CalculatorsPage() {
  return (
    <>
      <PageHero title="Investment Calculators" crumb="Calculators" subtitle="Eight free calculators — pick one to estimate growth, income or the SIP you need for a goal." />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6"><CalcCards /></div>
      </section>
    </>
  );
}
