export function compute({ biddersN, decisivenessR, prizeM }) {
  const N = Math.max(2, Math.round(Number(biddersN)));
  const r = Math.max(0.1, Math.min(2.0, Number(decisivenessR)));
  const V = Math.max(1, Number(prizeM));
  // Symmetric pure-strategy equilibrium exists when r <= N/(N-1)
  const rawDiss = r * (N - 1) / N;
  const dissipation = Math.min(1, rawDiss); // cap at 100% (mixed eq. full dissipation bound)
  const totalSpendM = V * dissipation;
  const perFirmSpendM = totalSpendM / N;
  const netProfitPerFirmM = (V - totalSpendM) / N;
  return { dissipation, totalSpendM, perFirmSpendM, netProfitPerFirmM };
}
