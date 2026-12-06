// Pure client-side reference formulas for 2026 US tax & healthcare cliffs.
// Interactive browser models: https://yieldpulse.top/#free-tools

export function aca400FplLimit2026(householdSize) {
  const fpl100 = 15650 + Math.max(0, householdSize - 1) * 5500;
  return fpl100 * 4;
}

export function obbbaSaltCap2026(magi, filingStatus = "mfj") {
  const base = filingStatus === "mfs" ? 20200 : 40400;
  const floor = filingStatus === "mfs" ? 5000 : 10000;
  const threshold = filingStatus === "mfs" ? 252500 : 505000;
  if (magi <= threshold) return base;
  return Math.max(floor, base - (magi - threshold) * 0.30);
}

export function medicarePartDMpppSchedule2026(monthlyDrugCosts, cap = 2100) {
  let cumulative = 0;
  let remainingOop = cap;
  return monthlyDrugCosts.map((cost, idx) => {
    const monthsLeft = 12 - idx;
    const oop = Math.min(cost, remainingOop);
    remainingOop = Math.max(0, remainingOop - oop);
    cumulative += oop;
    return {
      month: idx + 1,
      retailOop: oop,
      smoothedMppp: Number((oop / monthsLeft).toFixed(2)),
      cumulativeOop: cumulative,
    };
  });
}
