export function compute({ taxPct = 10, elast = 1.0, marketM = 100 } = {}) {
  const t = Math.max(0, Math.min(60, Number.isFinite(Number(taxPct)) ? Number(taxPct) : 10)) / 100;
  const e = Math.max(0.05, Number.isFinite(Number(elast)) ? Number(elast) : 1.0);
  const pq = Math.max(1, Number.isFinite(Number(marketM)) ? Number(marketM) : 100);
  const dwlM = 0.5 * e * t * t * pq;
  const revM = t * pq * Math.max(0.05, 1 - e * t);
  const costPerRevPct = revM > 0 ? (dwlM / revM) * 100 : 0;
  return { dwlM, revM, costPerRevPct, dwlBps: (dwlM / pq) * 10000 };
}
