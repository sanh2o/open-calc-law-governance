export function shapleyShubik(weights, quota) {
  const n = weights.length;
  const fact = [1];
  for (let i = 1; i <= n; i++) fact.push(fact[i - 1] * i);
  const piv = new Array(n).fill(0);
  const used = new Array(n).fill(false);
  const totalPerms = fact[n];
  function dfs(pos, sum) {
    if (pos === n) return;
    const remWays = fact[n - 1 - pos];
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      used[i] = true;
      const ns = sum + weights[i];
      if (sum < quota && ns >= quota) piv[i] += remWays;
      dfs(pos + 1, ns);
      used[i] = false;
    }
  }
  dfs(0, 0);
  const wSum = weights.reduce((a, b) => a + b, 0);
  return {
    weights, quota, totalPerms, piv,
    seatShare: weights.map((w) => (wSum ? w / wSum : 0)),
    power: piv.map((p) => (totalPerms ? p / totalPerms : 0)),
  };
}
