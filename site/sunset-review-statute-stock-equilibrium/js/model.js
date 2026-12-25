export function steadyStateStock(lambda, mu) {
  return lambda / Math.max(1e-4, mu);
}
export function stockAfterYears(s0, lambda, mu, years) {
  const sStar = steadyStateStock(lambda, mu);
  return sStar + (s0 - sStar) * Math.exp(-mu * years);
}
export function halfLifeYears(mu) {
  return Math.LN2 / Math.max(1e-4, mu);
}
