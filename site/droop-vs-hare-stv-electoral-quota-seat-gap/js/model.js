export function compute({ votes = 100000, seats = 5 } = {}) {
  const V = Math.max(100, Math.round(Number.isFinite(Number(votes)) ? Number(votes) : 100000));
  const S = Math.max(1, Math.min(200, Math.round(Number.isFinite(Number(seats)) ? Number(seats) : 5)));
  const hare = V / S;
  const droop = Math.floor(V / (S + 1)) + 1;
  const diffVotes = hare - droop;
  const droopPct = (droop / V) * 100;
  const harePct = (hare / V) * 100;
  return { droop, hare, diffVotes, droopPct, harePct, gapPp: harePct - droopPct };
}
