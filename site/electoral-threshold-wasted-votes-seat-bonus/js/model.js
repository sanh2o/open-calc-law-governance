export function compute({ votePct, wastedPct, seats }) {
  const v = Math.max(5, Math.min(80, Number(votePct))) / 100;
  const w = Math.max(0, Math.min(0.60, Number(wastedPct) / 100));
  const S = Math.max(50, Math.round(Number(seats)));
  const effDenom = Math.max(v, 1 - w);
  const seatSharePct = Math.min(100, (v / effDenom) * 100);
  const bonusPp = seatSharePct - v * 100;
  const multiplier = seatSharePct / (v * 100);
  const majorityFloorPct = 50 * (1 - w);
  const bonusSeats = Math.round((bonusPp / 100) * S);
  return { seatSharePct, bonusPp, multiplier, majorityFloorPct, bonusSeats };
}
