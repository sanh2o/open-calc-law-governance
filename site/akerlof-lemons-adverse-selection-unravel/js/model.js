export function compute({ buyerMult = 1.2, minQual = 0 } = {}) {
  const m = Math.max(1.0, Math.min(2.6, Number(buyerMult) || 1.2));
  const lo = Math.max(0, Math.min(8, Number(minQual) || 0));
  const hi = 10;
  // Seller with quality q in [lo, hi] sells iff q <= p.
  // Buyer willingness = m * E[q | lo <= q <= maxQ] = m * (lo + maxQ)/2.
  // Equilibrium survives at maxQ > lo iff m * (lo + hi)/2 >= hi -> hi * (1 - m/2) <= m*lo/2
  const fullAvg = 0.5 * (lo + hi);
  const fullBid = m * fullAvg;
  let maxTraded = lo;
  if (fullBid >= hi) maxTraded = hi;
  else {
    // Fixed point iter: q_{t+1} = min(hi, max(lo, m*(lo+q_t)/2))
    let q = hi;
    for (let i = 0; i < 40; i++) q = m * 0.5 * (lo + q);
    // Exact upper surviving quality if m < 2: q = (m*lo)/(2-m), else hi
    maxTraded = m >= 2 ? hi : Math.min(hi, Math.max(lo, (m * lo) / (2 - m)));
  }
  const tradedSharePct = hi > lo ? ((maxTraded - lo) / (hi - lo)) * 100 : 0;
  const eqPrice = m * 0.5 * (lo + maxTraded);
  const deadweightPct = 100 - tradedSharePct;
  return { maxTraded, tradedSharePct, eqPrice, deadweightPct };
}
