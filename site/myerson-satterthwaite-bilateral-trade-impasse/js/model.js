export function compute({ buyerShift, wedgeFrac, scaleK }) {
  const S = Math.max(1, Number(scaleK));
  const shift = Number(buyerShift) / S; // shift of buyer [shift, 1+shift] vs seller [0, 1]
  const w = Math.max(0, Math.min(0.8, Number(wedgeFrac)));
  // Monte-free grid integral over 100x100 uniform cells for exact transparency
  const N = 1000;
  let fullGains = 0, mechGains = 0, fullTrades = 0, mechTrades = 0;
  for (let i = 0; i < N; i++) {
    const c = (i + 0.5) / N;
    for (let j = 0; j < N; j++) {
      const v = shift + (j + 0.5) / N;
      const g = v - c;
      if (g > 0) {
        fullGains += g;
        fullTrades += 1;
        if (g >= w) {
          mechGains += g;
          mechTrades += 1;
        }
      }
    }
  }
  const realizedShare = fullGains > 0 ? mechGains / fullGains : 0;
  const lostTradePct = fullTrades > 0 ? (fullTrades - mechTrades) / fullTrades : 0;
  const efficiencyLossPct = 1 - realizedShare;
  return { realizedShare, lostTradePct, efficiencyLossPct, expectedGainK: (mechGains / (N * N)) * S };
}
