export function compute({ costShare = 0.4, costGapM = 20, lambdaTax = 0.3 } = {}) {
  const b = Math.max(0, Math.min(1, Number(costShare))); // 0 = fixed-price, 1 = cost-plus
  const dB = Math.max(1, Number(costGapM) || 20);
  const lam = Math.max(0.05, Math.min(0.8, Number(lambdaTax) || 0.3));
  // Info rent left to efficient firm: (1 - b) * dB
  const infoRentM = (1 - b) * dB;
  // Effort-loss deadweight from cost-sharing: 0.5 * b^2 * dB
  const effortLossM = 0.5 * b * b * dB;
  const socialCostM = lam * infoRentM + effortLossM;
  const optShare = Math.min(1, Math.max(0, lam));
  return { infoRentM, effortLossM, socialCostM, optShare };
}
