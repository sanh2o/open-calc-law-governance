export function compute({ giniPre = 0.40, concTax = 0.62, avgTaxPct = 15 } = {}) {
  const g = Math.max(0.05, Math.min(0.8, Number.isFinite(Number(giniPre)) ? Number(giniPre) : 0.40));
  const c = Math.max(0, Math.min(0.95, Number.isFinite(Number(concTax)) ? Number(concTax) : 0.62));
  const t = Math.max(0.01, Math.min(0.6, (Number.isFinite(Number(avgTaxPct)) ? Number(avgTaxPct) : 15) / 100));
  const kakwani = c - g;
  // Exact zero-reranking Reynolds-Smolensky inequality reduction: RS = [t / (1 - t)] * K
  const rsDrop = (t / (1 - t)) * kakwani;
  const giniPost = g - rsDrop;
  return { kakwani, rsDrop, giniPost, progressive: kakwani > 1e-12 ? 1 : 0 };
}
