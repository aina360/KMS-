"use client";

import { useState } from "react";
import { calcDefs, defaultValues, inrShort, type Field, type NumField, type Values } from "@/lib/calcdefs";
import { calculatorList, type CalcId } from "@/lib/calculators";
import { waLink } from "@/lib/site";

const fmtVal = (f: NumField, n: number) =>
  f.unit === "money" ? n.toLocaleString("en-IN") : f.unit === "pct" ? String(n) : String(n);

function NumInput({ f, value, onChange }: { f: NumField; value: number; onChange: (n: number) => void }) {
  const [text, setText] = useState<string | null>(null);
  const clamp = (n: number) => Math.min(f.max, Math.max(f.min, Math.round(n * 100) / 100));
  const pctFill = ((value - f.min) / (f.max - f.min)) * 100;
  const suffix = f.unit === "pct" ? "%" : f.unit === "years" ? "Years" : "";
  const id = `fld-${f.key}`;
  return (
    <div className="rounded-2xl">
      <label htmlFor={id} className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">{f.label}</label>
      <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-[#f6f1e6] px-3 py-2.5 ring-1 ring-[#ddd5c3] focus-within:ring-2 focus-within:ring-[#3a4048]">
        <div className="flex min-w-0 items-center gap-1.5">
          {f.unit === "money" && <span className="text-[#64748b]">₹</span>}
          <input
            id={id}
            inputMode="decimal"
            value={text ?? fmtVal(f, value)}
            onFocus={() => setText(String(value))}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^0-9.]/g, "");
              setText(raw);
              const n = parseFloat(raw);
              if (!Number.isNaN(n)) onChange(clamp(n));
            }}
            onBlur={() => setText(null)}
            className="w-full min-w-0 bg-transparent text-lg font-semibold text-[#1f2328] outline-none"
          />
          {suffix && <span className="text-sm text-[#64748b]">{suffix}</span>}
        </div>
        <div className="flex shrink-0 overflow-hidden rounded-lg ring-1 ring-[#d3c9b3]">
          <button type="button" aria-label={`Decrease ${f.label}`} onClick={() => { setText(null); onChange(clamp(value - f.step)); }} className="h-8 w-8 bg-white text-[#475569] transition hover:bg-[#faf7f0]">−</button>
          <button type="button" aria-label={`Increase ${f.label}`} onClick={() => { setText(null); onChange(clamp(value + f.step)); }} className="h-8 w-8 border-l border-[#d3c9b3] bg-white text-[#475569] transition hover:bg-[#faf7f0]">+</button>
        </div>
      </div>
      <input
        type="range"
        aria-label={f.label}
        min={f.min}
        max={f.max}
        step={f.step}
        value={value}
        onChange={(e) => { setText(null); onChange(+e.target.value); }}
        className="kps-range mt-4"
        style={{ ["--p" as string]: `${pctFill}%` }}
      />
    </div>
  );
}

function Choice({ f, value, onChange }: { f: Extract<Field, { kind: "choice" }>; value: string; onChange: (v: string) => void }) {
  return (
    <div className="sm:col-span-2">
      <p className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">{f.label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {f.options.map((o) => (
          <button key={o.v} type="button" aria-pressed={value === o.v} onClick={() => onChange(o.v)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${value === o.v ? "bg-[#c9a24a] text-[#1f2328]" : "bg-[#f2ede2] text-[#475569] hover:bg-[#ddd5c3]"}`}>
            {o.l}
          </button>
        ))}
      </div>
    </div>
  );
}

function Donut({ a, b, pct, label }: { a: number; b: number; pct: number; label: string }) {
  const total = a + b || 1;
  const r = 70, c = 2 * Math.PI * r;
  const bLen = (b / total) * c;
  return (
    <div className="relative mx-auto h-52 w-52">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" role="img" aria-label={`${label}: ${pct}%`}>
        <circle cx="100" cy="100" r={r} fill="none" stroke="#b3a98f" strokeWidth="26" />
        <circle cx="100" cy="100" r={r} fill="none" stroke="#c9a24a" strokeWidth="26" strokeDasharray={`${bLen} ${c - bLen}`} strokeLinecap="butt" style={{ transition: "stroke-dasharray .4s" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">{label}</span>
        <span className="text-3xl font-bold text-[#1f2328]">{pct}%</span>
      </div>
    </div>
  );
}

const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export default function CalculatorView({ id }: { id: CalcId }) {
  const def = calcDefs[id];
  const meta = calculatorList.find((c) => c.id === id)!;
  const [values, setValues] = useState<Values>(() => defaultValues(id));
  const out = def.compute(values);
  const set = (k: string, v: number | string) => setValues((s) => ({ ...s, [k]: v }));

  return (
    <div className="rounded-[2rem] bg-[#faf7f0] p-3 sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        {/* Inputs */}
        <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8" aria-label="Investment inputs">
          <h2 className="text-xl font-bold text-[#1f2328]">Investment Inputs</h2>
          <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {def.fields.map((f) => {
              if (f.kind === "choice") return <Choice key={f.key} f={f} value={String(values[f.key])} onChange={(v) => set(f.key, v)} />;
              if (f.showIf && !f.showIf(values)) return null;
              return <NumInput key={f.key} f={f} value={Number(values[f.key])} onChange={(n) => set(f.key, n)} />;
            })}
          </div>
          <p className="mt-7 flex items-start gap-3 rounded-xl bg-[#faf7f0] px-4 py-3 text-sm text-[#334155]" role="status">
            <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-[#3a4048]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.300 1 2.300h6c0-1 .4-1.800 1-2.300A7 7 0 0 0 12 2z" /></svg>
            {out.insight}
          </p>
        </section>

        {/* Results */}
        <div className="space-y-4">
          <div className="rounded-3xl bg-[#f1ebdd] p-5 text-[#1f2328] shadow-sm ring-1 ring-[#c9a24a]/40">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#8a6a22]"><Icon d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></span>
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-[#8a6a22] uppercase">{out.projectedLabel}</p>
                <p className="text-2xl font-bold" aria-live="polite">{out.projected}</p>
              </div>
            </div>
          </div>
          {[out.cardA, out.cardB].map((c, i) => (
            <div key={c.label} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#faf7f0] text-[#1f2328]">
                <Icon d={i === 0 ? "M3 7h18v12H3zM3 7l3-4h12l3 4M16 13h2" : "M5 20V10M12 20V4M19 20v-7"} />
              </span>
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">{c.label}</p>
                <p className="text-xl font-bold text-[#1f2328]">{c.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_340px]">
        {/* Year-by-year table */}
        <section className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5" aria-label="Year by year projection">
          <div className="h-12 bg-[#ebe4d3]" aria-hidden />
          <div className="max-h-[430px] overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-white">
                <tr className="text-[10px] tracking-wider text-[#64748b] uppercase">
                  <th className="px-6 py-3 text-left font-semibold">{out.headers[0]}</th>
                  <th className="px-6 py-3 text-right font-semibold">{out.headers[1]}</th>
                  <th className="px-6 py-3 text-right font-semibold">{out.headers[2]}</th>
                </tr>
              </thead>
              <tbody>
                {out.rows.map((r) => (
                  <tr key={r[0]} className="border-t border-[#ebe4d3] hover:bg-[#fbf9f4]">
                    <td className="px-6 py-3 font-medium text-[#1f2328]">{r[0]}</td>
                    <td className="px-6 py-3 text-right text-[#475569]">{r[1]}</td>
                    <td className="px-6 py-3 text-right font-semibold text-[#1f2328]">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5" aria-label="Yield breakdown">
            <h3 className="text-[11px] font-bold tracking-wider text-[#1f2328] uppercase">Yield breakdown</h3>
            <div className="mt-4"><Donut a={out.donut.a} b={out.donut.b} pct={out.donut.pct} label={out.donut.centerLabel} /></div>
            <div className="mt-4 flex justify-center gap-5 text-xs text-[#475569]">
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#b3a98f]" />{out.donut.aLabel} {inrShort(out.donut.a)}</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#c9a24a]" />{out.donut.bLabel} {inrShort(out.donut.b)}</span>
            </div>
          </section>
          <section className="rounded-3xl bg-[#f1ebdd] p-6 text-[#1f2328] shadow-sm ring-1 ring-[#c9a24a]/40">
            <p className="text-[10px] font-semibold tracking-wider text-[#8a6a22] uppercase">Investing protocol</p>
            <ul className="mt-4 space-y-3 text-xs font-bold tracking-wide uppercase">
              {def.protocol.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 text-[#8a6a22]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={waLink(`Hello KPS Prime Wealth, I used the ${meta.label} and would like to speak to an advisor.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#c9a24a] px-4 py-3 text-xs font-bold tracking-wider text-[#1f2328] uppercase transition hover:bg-[#d9b866]"
            >
              Speak to wealth advisor <span aria-hidden>→</span>
            </a>
          </section>
        </div>
      </div>

      <p className="mt-5 px-2 text-xs leading-relaxed text-[#64748b]">
        Results are illustrative estimates based on the assumed rate of return and are not guaranteed. Mutual fund investments are subject to market risks, read all scheme related documents carefully.
      </p>
    </div>
  );
}
