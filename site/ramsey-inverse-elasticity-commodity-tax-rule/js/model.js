export function compute({ eInelastic, eElastic, flatRatePct }) {
  const e1 = Math.max(0.1, Number(eInelastic));
  const e2 = Math.max(0.1, Number(eElastic));
  const tFlat = Math.max(0.01, Math.min(0.6, Number(flatRatePct) / 100));
  // Equal-expenditure base (p1*q1 = p2*q2 = 100 each) first-order DWL = 0.5 * e * t^2 * base
  // Revenue target R = 200 * tFlat; Ramsey keeps t1 * e1 = t2 * e2 (small-tax approx)
  const rTarget = 2 * tFlat;
  // Optimal rates: t1 = rTarget / (1 + e1/e2), t2 = t1 * (e1/e2)
  const t1 = rTarget / (1 + e1 / e2);
  const t2 = t1 * (e1 / e2);
  const dwlFlat = 0.5 * 100 * (e1 + e2) * tFlat * tFlat;
  const dwlRamsey = 0.5 * 100 * (e1 * t1 * t1 + e2 * t2 * t2);
  const savingsPct = (dwlFlat - dwlRamsey) / Math.max(1e-9, dwlFlat);
  const rateRatio = t1 / Math.max(1e-9, t2);
  return { t1Pct: t1 * 100, t2Pct: t2 * 100, dwlFlat, dwlRamsey, savingsPct, rateRatio };
}
