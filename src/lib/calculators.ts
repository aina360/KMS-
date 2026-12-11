export const calculatorList = [
  { id: "sip", label: "SIP Calculator", short: "Project the future value of a monthly SIP.", icon: "sip" },
  { id: "lumpsum", label: "Lumpsum Calculator", short: "See how a one-time investment can compound.", icon: "lumpsum" },
  { id: "stepup", label: "Step-up SIP Calculator", short: "Increase your SIP every year and watch it grow.", icon: "stepup" },
  { id: "swp", label: "SWP Calculator", short: "Check how long a corpus can fund monthly withdrawals.", icon: "swp" },
  { id: "cagr", label: "CAGR Calculator", short: "Find the annualised growth rate of an investment.", icon: "cagr" },
  { id: "ppf", label: "PPF Calculator", short: "Estimate your PPF maturity value.", icon: "ppf" },
  { id: "fd", label: "Fixed Deposit Calculator", short: "Calculate FD maturity with periodic compounding.", icon: "fd" },
  { id: "goal", label: "Goal Planner", short: "Find the monthly SIP needed for a future goal.", icon: "goal" },
] as const;

export type CalcId = (typeof calculatorList)[number]["id"];

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/** Future value of a monthly SIP (invested at start of each month). */
export function sipFutureValue(monthly: number, annualRate: number, years: number) {
  const i = annualRate / 12 / 100;
  const n = Math.round(years * 12);
  return i === 0 ? monthly * n : monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

/** SIP whose instalment increases by `stepUp` % every 12 months. */
export function stepUpSip(monthly: number, stepUp: number, annualRate: number, years: number) {
  const i = annualRate / 12 / 100;
  let bal = 0, invested = 0, m = monthly;
  for (let month = 1; month <= Math.round(years * 12); month++) {
    bal = (bal + m) * (1 + i);
    invested += m;
    if (month % 12 === 0) m *= 1 + stepUp / 100;
  }
  return { fv: bal, invested };
}

/** SWP simulation: balance after each month; returns month-by-month balance (stops at 0). */
export function swpSimulate(corpus: number, withdrawal: number, annualRate: number, maxMonths: number) {
  const i = annualRate / 12 / 100;
  const balances = [corpus];
  let bal = corpus;
  for (let m = 1; m <= maxMonths; m++) {
    bal = (bal - withdrawal) * (1 + i); // withdrawal at the start of each month
    if (bal <= 0) { balances.push(0); break; }
    balances.push(bal);
  }
  return balances;
}

/** PPF: deposits `perYear` split across `freq` instalments, interest on monthly balance, credited each year-end. */
export function ppf(perYear: number, years: number, ratePct: number, freq: 1 | 2 | 4 | 12) {
  const r = ratePct / 100 / 12;
  const gap = 12 / freq;
  const inst = perYear / freq;
  let bal = 0;
  for (let y = 0; y < years; y++) {
    let interest = 0;
    let running = bal;
    for (let m = 0; m < 12; m++) {
      if (m % gap === 0) running += inst;
      interest += running * r;
    }
    bal = running + interest;
  }
  return { maturity: bal, invested: perYear * years };
}

/** Fixed deposit with periodic compounding. */
export function fd(principal: number, ratePct: number, years: number, n: 1 | 2 | 4 | 12) {
  return principal * Math.pow(1 + ratePct / 100 / n, n * years);
}
