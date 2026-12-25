export function hamilton(pops, totalSeats) {
  const sum = pops.reduce((a, b) => a + b, 0);
  const quotas = pops.map((p) => (p * totalSeats) / sum);
  const seats = quotas.map((q) => Math.floor(q));
  let rem = totalSeats - seats.reduce((a, b) => a + b, 0);
  const order = quotas.map((q, i) => ({ i, frac: q - Math.floor(q) })).sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < rem; k++) seats[order[k].i]++;
  return seats;
}
export function huntingtonHill(pops, totalSeats) {
  const n = pops.length;
  const seats = new Array(n).fill(1);
  let assigned = n;
  while (assigned < totalSeats) {
    let best = 0, bestP = -1;
    for (let i = 0; i < n; i++) {
      const pr = pops[i] / Math.sqrt(seats[i] * (seats[i] + 1));
      if (pr > bestP) { bestP = pr; best = i; }
    }
    seats[best]++;
    assigned++;
  }
  return seats;
}
export function hhThreshold(n) {
  return Math.sqrt(n * (n + 1));
}
