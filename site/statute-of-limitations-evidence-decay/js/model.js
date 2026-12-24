export function retentionPct(years, alpha = 0.5) {
  return 100 * Math.pow(1 + Math.max(0, years), -Math.max(0, alpha));
}
export function errorNoiseFactor(years, alpha = 0.5) {
  return 100 / Math.max(1, retentionPct(years, alpha));
}
