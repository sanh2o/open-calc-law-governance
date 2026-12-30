export function compute({ bidders = 5, minCost = 40, spread = 40 } = {}) {
  const n = Math.max(1, Math.min(30, Math.round(Number(bidders) || 1)));
  const c0 = Math.max(5, Number(minCost) || 40);
  const w = Math.max(5, Number(spread) || 40);
  // Revenue equivalence: winning bid equals expected 2nd-lowest cost = c0 + w * 2/(n+1) for n>=2; n=1 hits ceiling c0+w
  const winBid = n === 1 ? c0 + w : c0 + (2 * w) / (n + 1);
  const markup = winBid - c0;
  const rentCapturedPct = ((w - markup) / w) * 100;
  return { winBid, markup, rentCapturedPct, costLowExp: c0 + w / (n + 1) };
}
