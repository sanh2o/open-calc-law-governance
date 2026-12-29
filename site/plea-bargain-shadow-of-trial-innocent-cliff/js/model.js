export function compute({ trialYrs, pleaYrs, errPct, riskAlpha }) {
  const sT = Math.max(0.5, Number(trialYrs));
  const sP = Math.max(0.1, Number(pleaYrs));
  const p = Math.max(0.001, Math.min(0.99, Number(errPct) / 100));
  const alpha = Math.max(0.5, Number(riskAlpha));
  // Certainty-equivalent prison years for an innocent defendant facing wrongful conviction risk p
  const maxPleaYrs = sT * Math.pow(p, 1 / alpha);
  const expTrialYrs = p * sT;
  const trialPenaltyX = sT / sP;
  const pleaSurplusYrs = maxPleaYrs - sP;
  const innocentPleads = pleaSurplusYrs > 0 ? 1 : 0;
  return { maxPleaYrs, expTrialYrs, trialPenaltyX, pleaSurplusYrs, innocentPleads };
}
