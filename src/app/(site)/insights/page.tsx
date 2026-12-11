import type { Metadata } from "next";
import LiveBlogs from "@/components/LiveBlogs";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Insights",
  description: "Market insights and articles on investing, insurance, bonds and wealth building from KPS Prime Wealth.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero title="Market Insights & Articles" crumb="Insights" subtitle="Stay informed on markets, mutual funds, SIPs and personal finance." />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Market Insights" title="Latest from the markets" text="Live articles from MoneyControl, Economic Times and Mint — refreshed every hour." />
          <div className="mt-12"><LiveBlogs /></div>
        </div>
      </section>
    </>
  );
}
