export function compute({ ratePct = 16, safeShare = 0.6, riskyProb = 0.5 } = {}) {
  const r = Math.max(0.01, Math.min(0.45, (Number(ratePct) || 16) / 100));
  const s = Math.max(0.1, Math.min(0.9, Number(safeShare) || 0.6));
  const pRisky = Math.max(0.2, Math.min(0.8, Number(riskyProb) || 0.5));
  const pSafe = 0.90;
  // Equal expected project payoff E[R] = 0.162 => safe succeeds at +18%, risky at +(0.162/pRisky)%
  const rSafeMax = 0.18;
  const rRiskyMax = (pSafe * rSafeMax) / pRisky;
  const safeIn = r <= rSafeMax ? 1 : 0;
  const riskyIn = r <= rRiskyMax ? 1 : 0;
  const activeWeight = safeIn * s + riskyIn * (1 - s);
  const avgProb = activeWeight > 0 ? (safeIn * s * pSafe + riskyIn * (1 - s) * pRisky) / activeWeight : 0;
  const bankExpRetPct = activeWeight > 0 ? (avgProb * (1 + r) - 1) * 100 : 0;
  const poolDefaultPct = activeWeight > 0 ? (1 - avgProb) * 100 : 0;
  return { bankExpRetPct, poolDefaultPct, avgProb, safeIn };
}
