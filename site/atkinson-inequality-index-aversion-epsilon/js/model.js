export function compute({ eps = 1.0, lowK = 20, highK = 80 } = {}) {
  const e = Math.max(0, Math.min(6, Number.isFinite(Number(eps)) ? Number(eps) : 1.0));
  const y1 = Math.max(1, Number.isFinite(Number(lowK)) ? Number(lowK) : 20);
  const y2 = Math.max(y1, Number.isFinite(Number(highK)) ? Number(highK) : 80);
  const meanK = 0.5 * (y1 + y2);
  let edeK = meanK;
  if (e === 0) edeK = meanK;
  else if (Math.abs(e - 1) < 1e-6) edeK = Math.sqrt(y1 * y2);
  else edeK = Math.pow(0.5 * (Math.pow(y1, 1 - e) + Math.pow(y2, 1 - e)), 1 / (1 - e));
  const atkIndex = 1 - edeK / meanK;
  return { atkIndex, edeK, meanK, wastePct: atkIndex * 100 };
}
