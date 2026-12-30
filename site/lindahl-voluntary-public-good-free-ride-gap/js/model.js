export function compute({ groupN, marginalVal, matchSubsidyPct }) {
  const N = Math.max(1, Math.round(Number(groupN)));
  const a = Math.max(1, Number(marginalVal));
  const sub = Math.max(0, Math.min(0.95, Number(matchSubsidyPct) / 100));
  const optimalG = N * a;
  // With matching subsidy s, private price of $1 public good is (1 - s), so Nash G = a / (1 - s)
  const nashG = Math.min(optimalG, a / (1 - sub));
  const provisionPct = nashG / optimalG;
  const freeRideGapPct = 1 - provisionPct;
  return { optimalG, nashG, provisionPct, freeRideGapPct };
}
