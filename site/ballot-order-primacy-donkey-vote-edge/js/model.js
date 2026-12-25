export function ballotEdge(k, biasFrac) {
  const baseline = 1 / k;
  const firstShare = (1 - biasFrac) / k + biasFrac;
  const otherShare = (1 - biasFrac) / k;
  const gapVsOther = firstShare - otherShare;
  const gapVsBaseline = firstShare - baseline;
  const multVsOther = otherShare > 0 ? firstShare / otherShare : Infinity;
  return { k, biasFrac, baseline, firstShare, otherShare, gapVsOther, gapVsBaseline, multVsOther };
}
