export function compute({ lowK = 15, highK = 105, gamma = 2 } = {}) {
  const lo = Math.max(2, Number(lowK) || 15);
  const hi = Math.max(lo, Number(highK) || 105);
  const g = Math.max(0, Math.min(8, Number(gamma) || 0));
  const meanK = 0.5 * (lo + hi);
  let ceK = meanK;
  if (g === 0) ceK = meanK;
  else if (Math.abs(g - 1) < 1e-6) ceK = Math.sqrt(lo * hi);
  else ceK = Math.pow(0.5 * (Math.pow(lo, 1 - g) + Math.pow(hi, 1 - g)), 1 / (1 - g));
  const rawlsRatio = lo / meanK;
  const equivDiscountPct = ((meanK - ceK) / meanK) * 100;
  return { meanK, ceK, rawlsFloorK: lo, equivDiscountPct, rawlsRatio };
}
