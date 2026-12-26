// Standard normal expected minimum order statistic coefficients E[min(Z_1..Z_n)]
const Z_MIN = { 1: 0, 2: -0.564, 3: -0.846, 4: -1.029, 5: -1.163, 6: -1.267, 8: -1.424, 10: -1.539, 15: -1.736, 20: -1.867, 30: -2.043 };
export function zMinApprox(n) {
  if (n in Z_MIN) return Z_MIN[n];
  return -Math.sqrt(2 * Math.log(Math.max(1.5, n))) + 0.5 / Math.sqrt(2 * Math.log(Math.max(1.5, n)));
}
export function expectedLowestBid(trueCost, sigmaPct, n) {
  const sigma = trueCost * (sigmaPct / 100);
  return trueCost + zMinApprox(n) * sigma;
}
export function expectedShortfallPct(sigmaPct, n) {
  return Math.max(0, -zMinApprox(n) * sigmaPct);
}
