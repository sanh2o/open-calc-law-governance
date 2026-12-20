export function clearanceClock(c, { disposalBoostPct = 0, filingCutPct = 0 } = {}) {
  const filed = c.filed_k_yr * (1 - filingCutPct);
  const disposed = c.disposed_k_yr * (1 + disposalBoostPct);
  const netClearPerYr = disposed - filed;
  const clears = netClearPerYr > 0;
  const yrsToClear = clears ? c.pending_k / netClearPerYr : Infinity;
  const ccrPct = (disposed / Math.max(1, filed)) * 100;
  return { ...c, filed, disposed, netClearPerYr, clears, yrsToClear, ccrPct };
}
export function summarizeCourts(courts, opts = {}) {
  return courts.map((c) => clearanceClock(c, opts));
}
