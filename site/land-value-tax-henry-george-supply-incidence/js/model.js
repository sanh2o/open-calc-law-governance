export function buyerBurdenShare(es, ed) {
  const denom = Math.max(1e-9, es + Math.abs(ed));
  return es / denom;
}
export function harbergerDwlPct(taxRate, es, ed) {
  // DWL / (P*Q) = 0.5 * t^2 * (es * |ed|) / (es + |ed|)
  const d = Math.abs(ed);
  if (es <= 0 || d <= 0) return 0;
  return 0.5 * taxRate * taxRate * ((es * d) / (es + d)) * 100;
}
