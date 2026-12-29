export function compute({ fundM, classM, feePct, claimPct }) {
  const S = Math.max(1, Number(fundM));
  const N = Math.max(0.05, Number(classM)); // millions of class members
  const f = Math.max(0.05, Math.min(0.50, Number(feePct) / 100));
  const a = 0.10; // notice & settlement administrator overhead share
  const r = Math.max(0.005, Math.min(1.0, Number(claimPct) / 100));
  const lawyerFeeM = S * f;
  const maxVictimPoolM = S * Math.max(0.05, 1 - f - a);
  // Claims-made reverter structure: each claimant receives their fixed per-capita share; unclaimed reverts
  const perClaimantUsd = maxVictimPoolM / N;
  const actualVictimCashM = maxVictimPoolM * r;
  const feeToVictimRatio = lawyerFeeM / actualVictimCashM;
  const revertedToDefM = maxVictimPoolM * (1 - r);
  return { lawyerFeeM, actualVictimCashM, perClaimantUsd, feeToVictimRatio, revertedToDefM };
}
