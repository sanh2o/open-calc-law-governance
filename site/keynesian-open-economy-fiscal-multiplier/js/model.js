export function compute({ mpc, taxRate, mpm }) {
  const c = Math.max(0, Math.min(0.98, Number(mpc) / 100));
  const t = Math.max(0, Math.min(0.8, Number(taxRate) / 100));
  const m = Math.max(0, Math.min(0.9, Number(mpm) / 100));
  const roundRecycle = Math.max(0, c * (1 - t) - m);
  const denom = 1 - c * (1 - t) + m;
  const multiplier = 1 / Math.max(1e-6, denom);
  const closedMult = 1 / Math.max(1e-6, 1 - c);
  const leakageShare = 1 - multiplier / closedMult;
  return { multiplier, closedMult, leakageShare, roundRecycle };
}
