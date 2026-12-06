# US 2026 Statutory Tax & Healthcare Reference Formulas (Pure JS)

Zero-dependency JavaScript reference implementations for major 2026 US statutory tax, healthcare, and compliance thresholds.

## 1. 2026 ACA 400% FPL Subsidy Cliff (IRC § 36B)

On January 1, 2026, enhanced IRA premium tax credit rules expire, restoring the hard 400% FPL subsidy cliff (`$62,600` single / `$84,600` 2-person household in the 48 contiguous states).

```js
export function aca400FplLimit2026(householdSize) {
  const fpl100 = 15650 + Math.max(0, householdSize - 1) * 5500;
  return fpl100 * 4;
}
```

- Interactive browser model: [2026 ACA 400% FPL Subsidy Cliff & MAGI Calculator](https://yieldpulse.top/tools/aca-400-fpl-subsidy-cliff-calculator)

## 2. 2026 OBBBA $40,400 SALT Cap Torpedo & Schedule 1-A Overtime

Between `$505,000` and `$606,000` MAGI (MFJ), the `$40,400` SALT cap phases down by 30% per dollar (`floor = $10,000`), creating an effective **45.5% federal marginal rate** inside the 35% bracket.

```js
export function obbbaSaltCap2026(magi, filingStatus = "mfj") {
  const base = filingStatus === "mfs" ? 20200 : 40400;
  const floor = filingStatus === "mfs" ? 5000 : 10000;
  const threshold = filingStatus === "mfs" ? 252500 : 505000;
  if (magi <= threshold) return base;
  return Math.max(floor, base - (magi - threshold) * 0.30);
}
```

- Interactive browser model: [2026 OBBBA $40,400 SALT Cap Torpedo & Overtime Calculator](https://yieldpulse.top/tools/obbba-salt-cap-torpedo-overtime-calculator)

## 3. 2026 Medicare Part D $2,100 Out-of-Pocket Cap & MPPP Smoothing

Under CMS 2026 rules, Part D annual out-of-pocket spending is capped at **`$2,100`**, and the Medicare Prescription Payment Plan (MPPP) spreads remaining costs evenly across remaining months of the calendar year (`12 - m + 1`).

- Interactive browser model: [2026 Medicare Part D $2,100 Cap & MPPP Calculator](https://yieldpulse.top/tools/medicare-part-d-2100-mppp-calculator)

## Additional Statutory Browser Tools

- [2026 Medicare IRMAA & Form SSA-44 Calculator](https://yieldpulse.top/tools/medicare-irmaa-ssa44-calculator)
- [2026 ISO AMT Crossover & QSBS § 1202 Calculator](https://yieldpulse.top/tools/iso-amt-qsbs-calculator)
- [WH-347 Certified Payroll Fringe Calculator](https://yieldpulse.top/tools/wh347-certified-payroll-fringe-calculator)
- [Net 30 & Invoice Late Fee Calculator](https://yieldpulse.top/tools/invoice-late-fee-net-terms-calculator)
