import Link from "next/link";
import { calculatorList, type CalcId } from "@/lib/calculators";

const paths: Record<CalcId, string> = {
  sip: "M4 19h16M7 15v-4M12 15V8M17 15v-6M5 8l5-4 4 3 5-4",
  lumpsum: "M12 3v18M7 8c0-2 2-3 5-3s5 1 5 3-2 3-5 3-5 1-5 3 2 3 5 3 5-1 5-3",
  stepup: "M4 19h4v-4h4v-4h4V7h4M4 19V5",
  swp: "M12 3v12M8 11l4 4 4-4M5 19h14",
  cagr: "M4 18l5-6 4 3 7-9M15 6h5v5",
  ppf: "M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6zM9 12l2 2 4-4",
  fd: "M4 10l8-6 8 6M6 10v8M10 10v8M14 10v8M18 10v8M4 20h16",
  goal: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
};

export function CalcIcon({ id, className = "h-6 w-6" }: { id: CalcId; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[id]} />
    </svg>
  );
}

export default function CalcCards({ exclude }: { exclude?: CalcId }) {
  const list = calculatorList.filter((c) => c.id !== exclude);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((c) => (
        <Link key={c.id} href={`/calculators/${c.id}`} className="group relative overflow-hidden rounded-2xl border border-[#ddd5c3] bg-white p-6 transition hover:-translate-y-1 hover:border-[#3a4048] hover:shadow-xl">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#faf7f0] text-[#1f2328] transition group-hover:bg-[#1f2328] group-hover:text-white">
            <CalcIcon id={c.id} />
          </span>
          <h3 className="mt-5 text-lg font-bold text-[#1f2328]">{c.label}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#64748b]">{c.short}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1f2328]">Open calculator <span aria-hidden className="transition group-hover:translate-x-1">→</span></span>
        </Link>
      ))}
    </div>
  );
}
