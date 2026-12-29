function comb(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= Math.min(k, n - k); i++) r = (r * (n - i + 1)) / i;
  return r;
}
export function compute({ panelN, quorumK, jurorQ }) {
  const N = Math.max(6, Math.min(12, Math.round(Number(panelN))));
  const K = Math.max(Math.ceil(N * 0.65), Math.min(N, Math.round(Number(quorumK))));
  const q = Math.max(0.05, Math.min(0.99, Number(jurorQ) / 100));
  let pConv = 0;
  let pAcq = 0;
  for (let j = K; j <= N; j++) pConv += comb(N, j) * Math.pow(q, j) * Math.pow(1 - q, N - j);
  for (let j = 0; j <= N - K; j++) pAcq += comb(N, j) * Math.pow(q, j) * Math.pow(1 - q, N - j);
  const pHung = Math.max(0, 1 - pConv - pAcq);
  const convPct = pConv * 100;
  const acqPct = pAcq * 100;
  const hungPct = pHung * 100;
  const holdoutSlots = N - K;
  return { convPct, acqPct, hungPct, holdoutSlots };
}
