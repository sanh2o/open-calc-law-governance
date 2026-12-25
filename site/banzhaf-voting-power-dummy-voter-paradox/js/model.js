export function banzhafPower(weights, quota) {
  const n = weights.length;
  const swings = new Array(n).fill(0);
  const totalMasks = 1 << n;
  for (let mask = 0; mask < totalMasks; mask++) {
    let sum = 0;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) sum += weights[i];
    if (sum < quota) continue;
    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) && sum - weights[i] < quota) swings[i]++;
    }
  }
  const totalSwings = swings.reduce((a, b) => a + b, 0);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  return {
    weights,
    quota,
    swings,
    totalSwings,
    weightShares: weights.map((w) => (totalWeight ? w / totalWeight : 0)),
    powers: swings.map((s) => (totalSwings ? s / totalSwings : 0)),
  };
}
export function isDummy(weights, quota, idx) {
  return banzhafPower(weights, quota).swings[idx] === 0;
}
