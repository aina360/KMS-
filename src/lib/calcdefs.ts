import { fd, inr, ppf, sipFutureValue, stepUpSip, swpSimulate, type CalcId } from "./calculators";

export type NumField = {
  kind: "num";
  key: string;
  label: string;
  unit: "money" | "pct" | "years";
  min: number;
  max: number;
  step: number;
  def: number;
  showIf?: (v: Values) => boolean;
};
export type ChoiceField = {
  kind: "choice";
  key: string;
  label: string;
  options: { v: string; l: string }[];
  def: string;
};
export type Field = NumField | ChoiceField;
export type Values = Record<string, number | string>;

export type Output = {
  projectedLabel: string;
  projected: string;
  cardA: { label: string; value: string };
  cardB: { label: string; value: string };
  insight: string;
  headers: [string, string, string];
  rows: [string, string, string][];
  donut: { pct: number; centerLabel: string; aLabel: string; bLabel: string; a: number; b: number };
};

export type CalcDef = {
  id: CalcId;
  fields: Field[];
  protocol: string[];
  compute: (v: Values) => Output;
};

/** ₹ in lakh / crore short form, e.g. ₹15.53 L */
export const inrShort = (n: number) => {
  const x = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (x >= 1e7) return `${sign}₹${(x / 1e7).toFixed(2)} Cr`;
  if (x >= 1e5) return `${sign}₹${(x / 1e5).toFixed(2)} L`;
  return `${sign}${inr(x)}`;
};

const years = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const num = (v: Values, k: string) => Number(v[k]);
const money = (key: string, label: string, def: number, min: number, max: number, step: number): NumField => ({ kind: "num", key, label, unit: "money", min, max, step, def });
const pct = (key: string, label: string, def: number, min: number, max: number, step = 0.5): NumField => ({ kind: "num", key, label, unit: "pct", min, max, step, def });
const yrs = (key: string, label: string, def: number, min: number, max: number): NumField => ({ kind: "num", key, label, unit: "years", min, max, step: 1, def });
const freqOptions = [
  { v: "12", l: "Monthly" },
  { v: "4", l: "Quarterly" },
  { v: "2", l: "Half-Yearly" },
  { v: "1", l: "Annually" },
];

function growthOutput(opts: {
  projectedLabel: string;
  invested: number;
  value: number;
  rows: [string, string, string][];
  insight: string;
  cardALabel?: string;
}): Output {
  const gain = opts.value - opts.invested;
  return {
    projectedLabel: opts.projectedLabel,
    projected: inrShort(opts.value),
    cardA: { label: opts.cardALabel ?? "Invested", value: inrShort(opts.invested) },
    cardB: { label: "Est. wealth gained", value: inrShort(gain) },
    insight: opts.insight,
    headers: ["Year", "Invested", "Projected value"],
    rows: opts.rows,
    donut: {
      pct: opts.value > 0 ? Math.round((gain / opts.value) * 100) : 0,
      centerLabel: "Return ratio",
      aLabel: "Invested",
      bLabel: "Returns",
      a: opts.invested,
      b: Math.max(0, gain),
    },
  };
}

const DEFAULT_PROTOCOL = ["Compounding returns", "Long-term discipline", "Goal-based investing"];

export const calcDefs: Record<CalcId, CalcDef> = {
  sip: {
    id: "sip",
    protocol: ["Rupee cost averaging", "Compounding returns", "Long-term discipline"],
    fields: [money("m", "Monthly investment", 10000, 500, 200000, 500), pct("r", "Expected return rate (p.a.)", 12, 1, 30), yrs("y", "Time period", 15, 1, 40)],
    compute: (v) => {
      const m = num(v, "m"), r = num(v, "r"), y = num(v, "y");
      const fv = sipFutureValue(m, r, y), inv = m * y * 12;
      return growthOutput({
        projectedLabel: "Projected value",
        invested: inv,
        value: fv,
        rows: years(y).map((yr) => [`Y${yr}`, inrShort(m * 12 * yr), inrShort(sipFutureValue(m, r, yr))]),
        insight: `A monthly SIP of ${inr(m)} held for ${y} years may grow ${(fv / inv).toFixed(1)}× your invested amount at an illustrative ${r}% return.`,
      });
    },
  },
  lumpsum: {
    id: "lumpsum",
    protocol: DEFAULT_PROTOCOL,
    fields: [money("p", "Investment amount", 500000, 10000, 10000000, 10000), pct("r", "Expected return rate (p.a.)", 12, 1, 30), yrs("y", "Time period", 10, 1, 40)],
    compute: (v) => {
      const p = num(v, "p"), r = num(v, "r"), y = num(v, "y");
      const fv = p * Math.pow(1 + r / 100, y);
      return growthOutput({
        projectedLabel: "Projected value",
        invested: p,
        value: fv,
        rows: years(y).map((yr) => [`Y${yr}`, inrShort(p), inrShort(p * Math.pow(1 + r / 100, yr))]),
        insight: `A single investment held for ${y} years may grow ${(fv / p).toFixed(1)}× at an illustrative ${r}% return.`,
      });
    },
  },
  stepup: {
    id: "stepup",
    protocol: ["Rising contributions", "Compounding returns", "Long-term discipline"],
    fields: [money("m", "Starting monthly investment", 10000, 500, 200000, 500), pct("s", "Annual step-up", 10, 1, 50, 1), pct("r", "Expected return rate (p.a.)", 12, 1, 30), yrs("y", "Time period", 15, 1, 40)],
    compute: (v) => {
      const m = num(v, "m"), s = num(v, "s"), r = num(v, "r"), y = num(v, "y");
      const { fv, invested } = stepUpSip(m, s, r, y);
      return growthOutput({
        projectedLabel: "Projected value",
        invested,
        value: fv,
        rows: years(y).map((yr) => { const x = stepUpSip(m, s, r, yr); return [`Y${yr}`, inrShort(x.invested), inrShort(x.fv)] as [string, string, string]; }),
        insight: `Stepping up your SIP by ${s}% every year may grow your investments ${(fv / invested).toFixed(1)}× the amount invested at an illustrative ${r}% return.`,
      });
    },
  },
  swp: {
    id: "swp",
    protocol: ["Regular income", "Sustainable withdrawals", "Capital preservation"],
    fields: [
      { kind: "choice", key: "mode", label: "I want to know", options: [{ v: "last", l: "How long it will last" }, { v: "remain", l: "Balance after tenure" }], def: "last" },
      money("c", "Total investment", 500000, 50000, 100000000, 10000),
      money("w", "Withdrawal per month", 10000, 1000, 1000000, 1000),
      pct("r", "Expected return rate (p.a.)", 7, 1, 30),
      { ...yrs("y", "SWP tenure", 3, 1, 30), showIf: (v) => v.mode === "remain" },
    ],
    compute: (v) => {
      const c = num(v, "c"), w = num(v, "w"), r = num(v, "r"), y = num(v, "y");
      const last = v.mode === "last";
      const bal = swpSimulate(c, w, r, last ? 600 : y * 12);
      const exhausted = bal[bal.length - 1] <= 0;
      const L = bal.length - 1;
      const withdrawnAt = (idx: number) => w * Math.min(idx, exhausted ? Math.max(0, L - 1) : idx);
      const nYears = last ? Math.min(50, Math.max(1, Math.ceil(L / 12))) : y;
      const rows = years(nYears).map((yr) => {
        const idx = Math.min(yr * 12, L);
        return [`Y${yr}`, inrShort(withdrawnAt(idx)), inrShort(Math.max(0, bal[idx]))] as [string, string, string];
      });
      const withdrawn = withdrawnAt(L);
      const endBal = Math.max(0, bal[L]);
      const durText = `${Math.floor(L / 12)} yrs ${L % 12} mo`;
      const lasts = last && !exhausted;
      return {
        projectedLabel: last ? "Corpus will last" : "Remaining balance",
        projected: last ? (lasts ? "50+ years" : durText) : inrShort(endBal),
        cardA: { label: "Total withdrawn", value: inrShort(withdrawn) },
        cardB: { label: last ? "Corpus invested" : "Returns earned", value: inrShort(last ? c : Math.max(0, endBal + withdrawn - c)) },
        insight: last
          ? lasts ? `Monthly returns exceed your ${inr(w)} withdrawal, so this corpus is not exhausted within 50 years at an illustrative ${r}% return.` : `${inr(c)} can fund ${inr(w)} every month for about ${durText} at an illustrative ${r}% return.`
          : exhausted ? `The corpus is exhausted in ${durText}, before the ${y}-year tenure ends.` : `After ${y} years of withdrawing ${inr(w)} a month, about ${inr(endBal)} may remain at an illustrative ${r}% return.`,
        headers: ["Year", "Withdrawn", "Balance"],
        rows,
        donut: { pct: withdrawn + endBal > 0 ? Math.round((withdrawn / (withdrawn + endBal)) * 100) : 0, centerLabel: "Withdrawn", aLabel: "Withdrawn", bLabel: "Balance left", a: withdrawn, b: endBal },
      };
    },
  },
  cagr: {
    id: "cagr",
    protocol: ["Compare investments fairly", "Annualised growth", "Long-term view"],
    fields: [money("a", "Initial investment value", 100000, 1000, 100000000, 1000), money("b", "Final investment value", 250000, 1000, 1000000000, 1000), yrs("y", "Time period", 5, 1, 40)],
    compute: (v) => {
      const a = num(v, "a"), b = num(v, "b"), y = num(v, "y");
      const c = Math.pow(b / a, 1 / y) - 1;
      return {
        projectedLabel: "CAGR",
        projected: `${(c * 100).toFixed(2)}%`,
        cardA: { label: "Absolute gain", value: inrShort(b - a) },
        cardB: { label: "Growth multiple", value: `${(b / a).toFixed(2)}×` },
        insight: `Growing from ${inr(a)} to ${inr(b)} in ${y} years is a compound annual growth rate of ${(c * 100).toFixed(2)}%.`,
        headers: ["Year", "Initial", "Value at this CAGR"],
        rows: years(y).map((yr) => [`Y${yr}`, inrShort(a), inrShort(a * Math.pow(1 + c, yr))] as [string, string, string]),
        donut: { pct: b > 0 ? Math.round(((b - a) / b) * 100) : 0, centerLabel: "Gain share", aLabel: "Initial", bLabel: "Gain", a, b: Math.max(0, b - a) },
      };
    },
  },
  ppf: {
    id: "ppf",
    protocol: ["Disciplined saving", "Compounding returns", "Long-term horizon"],
    fields: [
      money("a", "Amount invested (per year)", 150000, 500, 150000, 500),
      yrs("y", "Time period", 15, 15, 50),
      { kind: "choice", key: "f", label: "Investment frequency", options: freqOptions, def: "1" },
      pct("r", "Rate of interest (p.a.)", 7.1, 1, 12, 0.1),
    ],
    compute: (v) => {
      const a = num(v, "a"), y = num(v, "y"), r = num(v, "r"), f = Number(v.f) as 1 | 2 | 4 | 12;
      const { maturity, invested } = ppf(a, y, r, f);
      return growthOutput({
        projectedLabel: "Maturity value",
        invested,
        value: maturity,
        cardALabel: "Total investment",
        rows: years(y).map((yr) => [`Y${yr}`, inrShort(a * yr), inrShort(ppf(a, yr, r, f).maturity)]),
        insight: `Investing ${inr(a)} a year for ${y} years at ${r}% may build ${(maturity / invested).toFixed(1)}× your deposits. PPF has a 15-year minimum, a ₹1.5 lakh yearly limit and a rate set by the Government each quarter.`,
      });
    },
  },
  fd: {
    id: "fd",
    protocol: ["Capital stability", "Predictable growth", "Fixed tenure"],
    fields: [
      money("p", "Deposit amount", 500000, 1000, 10000000, 1000),
      pct("r", "Rate of interest (p.a.)", 7, 1, 15, 0.1),
      yrs("y", "Time period", 5, 1, 30),
      { kind: "choice", key: "n", label: "Compounding frequency", options: freqOptions, def: "4" },
    ],
    compute: (v) => {
      const p = num(v, "p"), r = num(v, "r"), y = num(v, "y"), n = Number(v.n) as 1 | 2 | 4 | 12;
      const mv = fd(p, r, y, n);
      return growthOutput({
        projectedLabel: "Maturity value",
        invested: p,
        value: mv,
        cardALabel: "Deposit",
        rows: years(y).map((yr) => [`Y${yr}`, inrShort(p), inrShort(fd(p, r, yr, n))]),
        insight: `A deposit of ${inr(p)} at ${r}% for ${y} years may grow to ${inr(mv)} with the chosen compounding.`,
      });
    },
  },
  goal: {
    id: "goal",
    protocol: ["Goal-based investing", "Inflation-aware planning", "Long-term discipline"],
    fields: [money("t", "Goal amount (today’s value)", 5000000, 100000, 500000000, 100000), yrs("y", "Years to goal", 10, 1, 40), pct("r", "Expected return rate (p.a.)", 12, 1, 30), pct("i", "Expected inflation (p.a.)", 6, 0, 15)],
    compute: (v) => {
      const t = num(v, "t"), y = num(v, "y"), r = num(v, "r"), i = num(v, "i");
      const target = t * Math.pow(1 + i / 100, y);
      const sip = target / sipFutureValue(1, r, y);
      const invested = sip * y * 12;
      return {
        projectedLabel: "Required monthly SIP",
        projected: inrShort(sip),
        cardA: { label: "Goal after inflation", value: inrShort(target) },
        cardB: { label: "Total you invest", value: inrShort(invested) },
        insight: `To reach ${inr(t)} in today’s money in ${y} years (${inr(target)} after ${i}% inflation), you may need about ${inr(sip)} a month at an illustrative ${r}% return.`,
        headers: ["Year", "Invested", "Projected value"],
        rows: years(y).map((yr) => [`Y${yr}`, inrShort(sip * 12 * yr), inrShort(sip * sipFutureValue(1, r, yr))] as [string, string, string]),
        donut: { pct: target > 0 ? Math.round(((target - invested) / target) * 100) : 0, centerLabel: "Return ratio", aLabel: "You invest", bLabel: "Growth", a: invested, b: Math.max(0, target - invested) },
      };
    },
  },
};

export const defaultValues = (id: CalcId): Values =>
  Object.fromEntries(calcDefs[id].fields.map((f) => [f.key, f.def]));
