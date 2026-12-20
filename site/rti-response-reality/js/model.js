export function rtiPenaltyAudit(d, { violationShare = 0.18, penaltyOverride = null } = {}) {
  const rejectedK = d.applications_m * 1000 * d.rejected_pct;
  const penalties = penaltyOverride ?? d.penalties_imposed;
  const estViolations = d.second_appeals_k * 1000 * violationShare;
  const penaltyRatePct = (penalties / Math.max(1, estViolations)) * 100;
  const appealsPer1000 = (d.second_appeals_k * 1000) / (d.applications_m * 1e6) * 1000;
  return { rejectedK, estViolations, penalties, penaltyRatePct, appealsPer1000 };
}
