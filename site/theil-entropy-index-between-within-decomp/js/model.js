export function compute({ meanRatio = 3.0, withinGap = 0.0 } = {}) {
  const r = Math.max(1.0, Number.isFinite(Number(meanRatio)) ? Number(meanRatio) : 3.0);
  const w = Math.max(0.0, Number.isFinite(Number(withinGap)) ? Number(withinGap) : 0.0);
  const mu = 0.5 * (1 + r);
  const s1 = 1 / (1 + r);
  const s2 = r / (1 + r);
  const tBetween = 0.5 * (1 / mu) * Math.log(1 / mu) + 0.5 * (r / mu) * Math.log(r / mu);
  const tTotal = tBetween + w;
  const betweenSharePct = tTotal > 1e-12 ? (tBetween / tTotal) * 100 : 0;
  return { tTotal, tBetween, tWithin: w, betweenSharePct };
}
