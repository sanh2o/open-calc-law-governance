export function computeLsq(votesPct, seatsPct) {
  let sumSq = 0;
  for (let i = 0; i < votesPct.length; i++) sumSq += (votesPct[i] - seatsPct[i]) ** 2;
  return Math.sqrt(0.5 * sumSq);
}
export function twoPartyLsq(v1Pct, s1Pct) {
  return computeLsq([v1Pct, 100 - v1Pct], [s1Pct, 100 - s1Pct]);
}
