export function compute({ realIncome, inflPct, years, topRatePct }) {
  const Y0 = Math.max(20000, Number(realIncome));
  const pi = Math.max(0, Number(inflPct) / 100);
  const t = Math.max(1, Number(years));
  const r1 = 0.20;
  const r2 = Math.max(r1, Math.min(0.60, Number(topRatePct) / 100));
  const E0 = 15000; // personal exemption
  const T0 = 50000; // top-rate threshold
  const taxOf = (Y) => Math.max(0, Math.min(Y, T0) - E0) * r1 + Math.max(0, Y - T0) * r2;
  const factor = Math.pow(1 + pi, t);
  const eff0Pct = (taxOf(Y0) / Y0) * 100;
  const Ynom = Y0 * factor;
  const effTPct = (taxOf(Ynom) / Ynom) * 100;
  const creepPp = effTPct - eff0Pct;
  const realThreshLossPct = (1 - 1 / factor) * 100;
  const realTaxHikeUsd = (creepPp / 100) * Y0;
  return { eff0Pct, effTPct, creepPp, realThreshLossPct, realTaxHikeUsd };
}
