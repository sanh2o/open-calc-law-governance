export function compute({ taxPct = 5, trueValM = 10, turnoverPct = 5 } = {}) {
  const tau = Math.max(0.005, Math.min(0.25, (Number.isFinite(Number(taxPct)) ? Number(taxPct) : 5) / 100));
  const V = Math.max(0.5, Number.isFinite(Number(trueValM)) ? Number(trueValM) : 10);
  const p = Math.max(0.005, Math.min(0.30, (Number.isFinite(Number(turnoverPct)) ? Number(turnoverPct) : 5) / 100));
  // Linear buyer CDF F(b) = (b - 0.5V)/(1.0V) => FOC self-assessed price P* = V*(1 + 0.5*(1 - tau/p)) clamped in [0.5V, 1.5V]
  const shadeFrac = Math.max(-0.5, Math.min(0.5, 0.5 * (1 - tau / p)));
  const bidValM = V * (1 + shadeFrac);
  const annualTaxK = bidValM * tau * 1000;
  const sellProbPct = Math.max(0, Math.min(100, (1.5 - bidValM / V) * p * 100 * 2));
  const reportRatioPct = (bidValM / V) * 100;
  return { bidValM, annualTaxK, sellProbPct, reportRatioPct };
}
