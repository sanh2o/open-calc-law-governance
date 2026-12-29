export function compute({ stakePct, tiers }) {
  const s = Math.max(0.01, Math.min(1, Number(stakePct) / 100));
  const L = Math.max(1, Math.round(Number(tiers)));
  const cashFlowPct = Math.pow(s, L);
  const controlPct = s >= 0.5 ? 1.0 : s;
  const wedgeMultiple = controlPct / cashFlowPct;
  const selfCostPerDollar = cashFlowPct;
  return { cashFlowPct, controlPct, wedgeMultiple, selfCostPerDollar };
}
