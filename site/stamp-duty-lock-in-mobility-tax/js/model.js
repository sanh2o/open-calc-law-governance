export function lockInYears(m, { priceUsd = 450000, saveUsdYr = 3600 } = {}) {
  const taxUsd = priceUsd * (m.duty_pct / 100);
  const breakEvenYrs = taxUsd / Math.max(100, saveUsdYr);
  return { ...m, taxUsd, breakEvenYrs };
}
