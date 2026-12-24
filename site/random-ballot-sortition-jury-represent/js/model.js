export function moe95Pct(n, p = 0.5) {
  return 196 * Math.sqrt((p * (1 - p)) / Math.max(1, n));
}
export function missMinorityPct(n, pMin = 0.05) {
  return Math.pow(1 - Math.max(0, Math.min(0.99, pMin)), Math.max(1, n)) * 100;
}
