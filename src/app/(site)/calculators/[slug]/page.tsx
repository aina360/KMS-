import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CalcCards from "@/components/CalcCards";
import CalculatorView from "@/components/CalculatorView";
import { PageHero } from "@/components/ui";
import { calculatorList, type CalcId } from "@/lib/calculators";

export function generateStaticParams() {
  return calculatorList.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/calculators/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = calculatorList.find((x) => x.id === slug);
  return c ? { title: c.label, description: c.short } : {};
}

export default async function CalculatorPage({ params }: PageProps<"/calculators/[slug]">) {
  const { slug } = await params;
  const c = calculatorList.find((x) => x.id === slug);
  if (!c) notFound();
  return (
    <>
      <PageHero title={c.label} crumb={`Calculators / ${c.label}`} subtitle={c.short} />
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <CalculatorView key={c.id} id={c.id as CalcId} />
        </div>
      </section>
      <section className="bg-[#ebe4d3] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-bold text-[#1f2328]">More calculators</h2>
          <CalcCards exclude={c.id as CalcId} />
        </div>
      </section>
    </>
  );
}
