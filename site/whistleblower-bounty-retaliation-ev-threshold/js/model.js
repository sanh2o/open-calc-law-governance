export function compute({ fraudM, bountyPct, winPct, retalLossM }) {
  const F = Math.max(0.5, Number(fraudM));
  const b = Math.max(0.01, Math.min(0.5, Number(bountyPct) / 100));
  const pWin = Math.max(0.01, Math.min(0.95, Number(winPct) / 100));
  const loss = Math.max(0.05, Number(retalLossM));
  const legalFee = 0.33; // standard contingency counsel share
  const pRetal = 0.70;   // empirical career-disruption probability for internal reporters
  const expRewardM = pWin * b * (1 - legalFee) * F;
  const expRetalM = pRetal * loss;
  const netEvM = expRewardM - expRetalM;
  const breakevenFraudM = expRetalM / (pWin * b * (1 - legalFee));
  return { expRewardM, expRetalM, netEvM, breakevenFraudM };
}
