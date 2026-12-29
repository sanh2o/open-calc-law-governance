function normCdf(z) {
  // Abramowitz & Stegun 7.1.26 accurate erf approximation (max err < 1.5e-7)
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-x * x);
  return 0.5 * (1 + sign * y);
}
function normInv(p) {
  // Bisection on normCdf for exact inverse in [-6, 6]
  let lo = -6, hi = 6;
  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi);
    if (normCdf(mid) < p) lo = mid; else hi = mid;
  }
  return 0.5 * (lo + hi);
}
export function compute({ supportPct, threshPct, gates, spreadPct }) {
  const mu = Number(supportPct);
  const q = Number(threshPct);
  const K = Math.max(1, Math.round(Number(gates)));
  const sig = Math.max(1, Number(spreadPct));
  const singleGateProb = normCdf((mu - q) / sig);
  const compoundPassProb = Math.pow(singleGateProb, K);
  const vetoMinorityPct = Math.max(0, 100 - q);
  const neededFor50Pct = q + sig * normInv(Math.pow(0.5, 1 / K));
  return { singleGateProb, compoundPassProb, vetoMinorityPct, neededFor50Pct };
}
