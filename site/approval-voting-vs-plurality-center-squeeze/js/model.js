export function compute({ leftPct, midPct, crossApprove }) {
  const L = Math.max(0, Math.min(100, Number(leftPct)));
  const M = Math.max(0, Math.min(100 - L, Number(midPct)));
  const R = Math.max(0, 100 - L - M);
  const ca = Math.max(0, Math.min(100, Number(crossApprove))) / 100;
  const pluralityMidLead = M - Math.max(L, R);
  const approvalMid = M + ca * (L + R);
  const approvalMaxFlank = Math.max(L, R) + 0.5 * ca * M;
  const approvalMidLead = approvalMid - approvalMaxFlank;
  const squeezed = (M < L && M < R && approvalMidLead > 0) ? 1 : 0;
  return { rightPct: R, pluralityMidLead, approvalMid, approvalMidLead, squeezed };
}
