export function compute({ alpha = 1.5, elast = 0.25 } = {}) {
  const a = Math.max(1.05, Math.min(4.0, Number.isFinite(Number(alpha)) ? Number(alpha) : 1.5));
  const e = Math.max(0.05, Math.min(2.0, Number.isFinite(Number(elast)) ? Number(elast) : 0.25));
  const tauPeak = 1 / (1 + a * e);
  const keepShare = 1 - tauPeak;
  return { tauPeakPct: tauPeak * 100, keepPct: keepShare * 100, prodAE: a * e, meanRatio: a / (a - 1) };
}
