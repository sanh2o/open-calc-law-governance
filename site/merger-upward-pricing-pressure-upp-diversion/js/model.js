export function compute({ divPct, marginPct, effPct }) {
  const D = Math.max(0.01, Math.min(0.85, Number(divPct) / 100));
  const m = Math.max(0.05, Math.min(0.90, Number(marginPct) / 100));
  const E = Math.max(0.0, Math.min(0.50, Number(effPct) / 100));
  // Symmetric Farrell-Shapiro (2010) GUPPI and net UPP as % of pre-merger price
  const guppiPct = D * m * 100;
  const uppPct = (D * m - E * (1 - m)) * 100;
  // Critical marginal-cost reduction E* needed so UPP = 0
  const critEffPct = ((D * m) / (1 - m)) * 100;
  // Symmetric linear-demand Nash-Bertrand approximate price change
  const estPriceRisePct = (uppPct / (2 * (1 - D)));
  return { guppiPct, uppPct, critEffPct, estPriceRisePct };
}
