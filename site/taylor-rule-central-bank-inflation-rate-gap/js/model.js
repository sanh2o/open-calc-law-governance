export function compute({ inflPct = 4.0, outGapPct = 0.0, rStarPct = 2.0 } = {}) {
  const pi = Number.isFinite(Number(inflPct)) ? Number(inflPct) : 4.0;
  const y = Number.isFinite(Number(outGapPct)) ? Number(outGapPct) : 0.0;
  const rStar = Number.isFinite(Number(rStarPct)) ? Number(rStarPct) : 2.0;
  const targetPi = 2.0;
  const policyRate = rStar + pi + 0.5 * (pi - targetPi) + 0.5 * y;
  const realRate = policyRate - pi;
  return { policyRate, realRate, zlbHit: policyRate < 0 ? 1 : 0, hikeAboveReal: realRate - rStar };
}
