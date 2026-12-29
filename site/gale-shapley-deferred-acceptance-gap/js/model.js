export function compute({ n }) {
  const N = Math.max(2, Math.round(Number(n)));
  // Exact harmonic H_N for small N or Euler-Mascheroni asymptotics
  const lnN = Math.log(N);
  const propRank = lnN + 0.5772156649 + 1 / (2 * N);
  const recvRank = N / Math.max(1, lnN);
  const asymRatio = recvRank / propRank;
  const propTopPct = (propRank / N) * 100;
  return { propRank, recvRank, asymRatio, propTopPct };
}
