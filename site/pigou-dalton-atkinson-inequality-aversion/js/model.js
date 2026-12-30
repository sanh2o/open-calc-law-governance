export function compute({ epsilon, bottomSharePct, topSharePct }) {
  const eps = Math.max(0.1, Number(epsilon));
  const s1 = Math.max(1, Math.min(18, Number(bottomSharePct)));
  const s5 = Math.max(22, Math.min(75, Number(topSharePct)));
  const rem = Math.max(10, 100 - s1 - s5);
  // Smooth middle quintiles summing to rem
  const shares = [s1, rem * 0.20, rem * 0.30, rem * 0.50, s5];
  const incomes = shares.map((s) => s * 5); // mean = 100
  const mu = 100;
  let ede = mu;
  if (Math.abs(eps - 1.0) < 1e-6) {
    const logSum = incomes.reduce((a, y) => a + Math.log(Math.max(1e-6, y)), 0);
    ede = Math.exp(logSum / 5);
  } else {
    const pSum = incomes.reduce((a, y) => a + Math.pow(Math.max(1e-6, y), 1 - eps), 0);
    ede = Math.pow(pSum / 5, 1 / (1 - eps));
  }
  const atkinson = Math.max(0, Math.min(1, 1 - ede / mu));
  return { atkinson, ede, ratioTopBot: s5 / s1, welfareKeep: 1 - atkinson };
}
