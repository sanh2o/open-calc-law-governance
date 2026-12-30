export function compute({ rdBeta = 0.25, discPct = 6, demandElast = 1.0 } = {}) {
  const beta = Math.max(0.05, Math.min(0.8, Number.isFinite(Number(rdBeta)) ? Number(rdBeta) : 0.25));
  const r = Math.max(0.02, Math.min(0.15, (Number.isFinite(Number(discPct)) ? Number(discPct) : 6) / 100));
  const eps = Math.max(0.3, Math.min(3.0, Number.isFinite(Number(demandElast)) ? Number(demandElast) : 1.0));
  // Nordhaus closed-form proxy: optimal T* rises with lower beta, higher demand elasticity, and lower r
  const termRatio = 1 + (eps * (1 - beta)) / (beta * 1.6);
  const optYears = Math.max(1, Math.min(60, Math.log(termRatio) / r));
  const pvFrac = 1 - Math.exp(-r * optYears);
  const dwlIndex = 0.5 * (1 / eps) * pvFrac * 100;
  return { optYears, pvSharePct: pvFrac * 100, dwlIndex, annDiscount: r * 100 };
}
