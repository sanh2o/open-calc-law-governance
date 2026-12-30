export function compute({ votePct = 55, exponent = 3 } = {}) {
  const v = Math.max(0.05, Math.min(0.95, (Number.isFinite(Number(votePct)) ? Number(votePct) : 55) / 100));
  const k = Math.max(1, Math.min(5, Number.isFinite(Number(exponent)) ? Number(exponent) : 3));
  const odds = Math.pow(v / (1 - v), k);
  const s = odds / (1 + odds);
  const seatPct = s * 100;
  const bonusPp = seatPct - v * 100;
  return { seatPct, bonusPp, seatOdds: odds, swingSlope: k * s * (1 - s) / (v * (1 - v)) };
}
