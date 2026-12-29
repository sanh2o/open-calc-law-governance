export function compute({ testPct, ctrlPct, cellN, barPct }) {
  const pT = Math.max(0.01, Math.min(0.99, Number(testPct) / 100));
  const pC = Math.max(0.0, Math.min(0.95, Number(ctrlPct) / 100));
  const n = Math.max(30, Math.round(Number(cellN)));
  const bar = Math.max(5, Math.min(40, Number(barPct)));
  const netPct = (pT - pC) * 100;
  const se = Math.sqrt((pT * (1 - pT)) / n + (pC * (1 - pC)) / n);
  const moe95Pct = 1.96 * se * 100;
  const ciLowPct = netPct - moe95Pct;
  const zVsZero = se > 0 ? (pT - pC) / se : 0;
  const clearsBar = ciLowPct >= bar ? 1 : 0;
  return { netPct, moe95Pct, ciLowPct, zVsZero, clearsBar };
}
