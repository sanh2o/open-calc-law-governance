export function banzhafIndex(weights, quota) {
  const n = weights.length;
  const swings = new Array(n).fill(0);
  const masks = 1 << n;
  for (let m = 0; m < masks; m++) {
    let sum = 0;
    for (let i = 0; i < n; i++) if (m & (1 << i)) sum += weights[i];
    if (sum >= quota) {
      for (let i = 0; i < n; i++) {
        if ((m & (1 << i)) && sum - weights[i] < quota) swings[i]++;
      }
    }
  }
  const totSwings = swings.reduce((a, b) => a + b, 0);
  return {
    weights, quota, swings, totSwings,
    power: swings.map((s) => (totSwings ? s / totSwings : 0)),
  };
}
