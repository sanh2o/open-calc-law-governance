export function capexMetrics(cities, { extraExecPct = 0 } = {}) {
  return cities.map((c) => {
    const actualAdj = Math.min(c.budget, c.actual * (1 + extraExecPct));
    const utilPct = (actualAdj / c.budget) * 100;
    const unspentPct = 100 - utilPct;
    const unspentAmt = c.budget - actualAdj;
    return { ...c, actualAdj, utilPct, unspentPct, unspentAmt };
  });
}
