export function compute({ costCapPct = 7, allowedPct = 10, alphaCap = 0.5 } = {}) {
  const r = Math.max(0.02, (Number(costCapPct) || 7) / 100);
  const s = Math.max(r, (Number(allowedPct) || 10) / 100);
  const a = Math.max(0.2, Math.min(0.85, Number(alphaCap) || 0.5));
  const wedgePp = (s - r) * 100;
  // Simplified effective capital-price ratio (s / r) proxy for K/L inflation in regulated rate-base model
  const klMult = s / r;
  const excessCapPct = (Math.pow(klMult, 1 - a) - 1) * 100;
  const rateBaseBonus = wedgePp * klMult;
  return { klMult, excessCapPct, wedgePp: wedgePp === 0 ? 0 : wedgePp, rateBaseBonus };
}
