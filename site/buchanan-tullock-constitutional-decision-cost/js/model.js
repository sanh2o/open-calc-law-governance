export function compute({ thresholdPct = 62, stakesE = 100, delayD = 25 } = {}) {
  const f = Math.max(0.1, Math.min(0.98, (Number(thresholdPct) || 62) / 100));
  const e0 = Math.max(10, Number(stakesE) || 100);
  const d0 = Math.max(5, Number(delayD) || 25);
  const extCost = e0 * Math.pow(1 - f, 1.6);
  const decCost = d0 * (f / (1.02 - f));
  const totalCost = extCost + decCost;
  // Find optimal f on grid 0.10..0.98
  let bestF = 0.5, bestC = Infinity;
  for (let i = 10; i <= 98; i++) {
    const fi = i / 100;
    const ci = e0 * Math.pow(1 - fi, 1.6) + d0 * (fi / (1.02 - fi));
    if (ci < bestC) { bestC = ci; bestF = fi; }
  }
  return { extCost, decCost, totalCost, optimalPct: bestF * 100 };
}
