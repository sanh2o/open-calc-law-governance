export function compute({ startPct, wavePct, renewFrac, cycles }) {
  const s0 = Number(startPct), w = Number(wavePct);
  const f = Math.max(0.05, Math.min(1, Number(renewFrac) / 100));
  const k = Math.max(0, Math.round(Number(cycles)));
  const decay = Math.pow(1 - f, k);
  const seatPct = w + (s0 - w) * decay;
  const gapClosedPct = 1 - decay;
  let cyclesTo50 = 0;
  if (s0 < 50 && w > 50) {
    cyclesTo50 = Math.ceil(Math.log((50 - w) / (s0 - w)) / Math.log(1 - f));
  } else if (s0 < 50) {
    cyclesTo50 = 99;
  }
  return { seatPct, gapClosedPct, cyclesTo50, lagPts: w - seatPct };
}
