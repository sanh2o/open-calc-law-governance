export function compute({ agencies, monthsEach, passPct }) {
  const K = Math.max(1, Math.round(Number(agencies)));
  const t = Math.max(1, Number(monthsEach));
  const p = Math.max(0.1, Math.min(0.99, Number(passPct) / 100));
  const approvalProb = Math.pow(p, K);
  const serialMonths = K * t;
  // Expected max of K i.i.d. Exponential(mean=t) review times = t * H_K
  let hk = 0;
  for (let j = 1; j <= K; j++) hk += 1 / j;
  const parallelMonths = t * hk;
  const timeSavedPct = 1 - parallelMonths / serialMonths;
  return { approvalProb, serialMonths, parallelMonths, timeSavedPct, harmonicK: hk };
}
