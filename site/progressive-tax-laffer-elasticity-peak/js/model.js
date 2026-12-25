export function saezPeakRate(a, e) {
  return 1 / (1 + Math.max(0, a) * Math.max(0, e));
}
export function lafferRevenue(tau, e) {
  // Normalized constant-elasticity top-bracket revenue proxy
  return tau * Math.pow(Math.max(0, 1 - tau), e);
}
