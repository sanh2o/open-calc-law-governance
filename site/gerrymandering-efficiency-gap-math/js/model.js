export function efficiencyGap(voteAPct, seatAPct) {
  // For equal-population 2-party districts: EG = (S_A - 50) - 2 * (V_A - 50)
  const egPct = (seatAPct - 50) - 2 * (voteAPct - 50);
  const absEg = Math.abs(egPct);
  const flagged = absEg >= 8.0;
  return { voteAPct, seatAPct, egPct, absEg, flagged };
}
