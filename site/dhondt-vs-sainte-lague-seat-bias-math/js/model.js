export function allocateSeats(votes, totalSeats, method = 'dhondt') {
  const n = votes.length;
  const seats = new Array(n).fill(0);
  const divisor = (s) => {
    if (method === 'sainte-lague') return 2 * s + 1;
    if (method === 'modified') return s === 0 ? 1.4 : 2 * s + 1;
    return s + 1;
  };
  for (let k = 0; k < totalSeats; k++) {
    let best = 0, bestQ = -1;
    for (let i = 0; i < n; i++) {
      const q = votes[i] / divisor(seats[i]);
      if (q > bestQ + 1e-12) { bestQ = q; best = i; }
    }
    seats[best]++;
  }
  return seats;
}
export function gallagherIndex(votes, seats) {
  const vSum = votes.reduce((a, b) => a + b, 0);
  const sSum = seats.reduce((a, b) => a + b, 0);
  let sumSq = 0;
  for (let i = 0; i < votes.length; i++) {
    const d = (100 * votes[i]) / vSum - (100 * seats[i]) / sSum;
    sumSq += d * d;
  }
  return Math.sqrt(0.5 * sumSq);
}
