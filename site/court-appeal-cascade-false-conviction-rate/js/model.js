export function independentError(e, k) {
  return Math.pow(e, k);
}
export function correlatedError(e, k, rho) {
  // Simple deferred-review model: each appeal after first inherits rho probability of rubber-stamping
  let cur = e;
  for (let i = 1; i < k; i++) cur *= rho + (1 - rho) * e;
  return cur;
}
export function falseAcquittal(fn, k) {
  // Any stage acquitting frees the guilty defendant -> 1 - (1 - fn)^k
  return 1 - Math.pow(1 - fn, k);
}
