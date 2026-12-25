export function marginOfError(n, p = 0.5, z = 1.96) {
  return z * Math.sqrt((p * (1 - p)) / Math.max(1, n));
}
export function fpcFactor(n, N) {
  if (N <= n) return 0;
  return Math.sqrt((N - n) / Math.max(1, N - 1));
}
export function requiredSample(moe, p = 0.5, z = 1.96) {
  return Math.ceil((z * z * p * (1 - p)) / (moe * moe));
}
