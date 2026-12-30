export function compute({ gamma = 2, shockPct = 20 } = {}) {
  const g = Math.max(0, Math.min(12, Number(gamma) || 0));
  const s = Math.max(0.01, Math.min(0.6, (Number(shockPct) || 20) / 100));
  const hi = 1 + s, lo = 1 - s;
  let ce = 1;
  if (g === 0) ce = 1;
  else if (Math.abs(g - 1) < 1e-6) ce = Math.sqrt(hi * lo);
  else {
    const eu = 0.5 * (Math.pow(hi, 1 - g) + Math.pow(lo, 1 - g));
    ce = Math.pow(eu, 1 / (1 - g));
  }
  const exactPremPct = Math.max(0, (1 - ce) * 100);
  const approxPremPct = 0.5 * g * s * s * 100;
  const gapPct = exactPremPct - approxPremPct;
  return { cePct: ce * 100, exactPremPct, approxPremPct, gapPct: gapPct === 0 ? 0 : gapPct };
}
