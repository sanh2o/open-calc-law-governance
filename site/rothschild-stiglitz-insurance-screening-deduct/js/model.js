export function compute({ pLowPct = 10, pHighPct = 40, lossK = 10 } = {}) {
  const pl = Math.max(0.01, Math.min(0.45, (Number.isFinite(Number(pLowPct)) ? Number(pLowPct) : 10) / 100));
  const ph = Math.max(pl + 0.02, Math.min(0.85, (Number.isFinite(Number(pHighPct)) ? Number(pHighPct) : 40) / 100));
  const L = Math.max(1, Number.isFinite(Number(lossK)) ? Number(lossK) : 10);
  // High-risk IC constraint proxy (linear risk-adjusted utility slope): qMax = (pl / ph) * 100% bounded for clarity
  // Exact zero-profit fair premium ratio drives deductible share
  const ratio = pl / ph;
  const maxCoverPct = Math.max(10, Math.min(95, (1 - 0.8 * (1 - ratio)) * 100));
  const deductPct = 100 - maxCoverPct;
  const lowPremK = (maxCoverPct / 100) * L * pl;
  const highPremK = L * ph;
  return { maxCoverPct, deductPct, lowPremK, highPremK };
}
