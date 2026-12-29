export function compute({ aShare, clones }) {
  const sA = Math.max(0, Math.min(100, Number(aShare))) / 100;
  const sB = 1 - sA;
  const k = Math.max(0, Math.round(Number(clones)));
  // Candidates: A, B, and k clones of B (total N = 2 + k). Top gets N-1 points, bottom gets 0.
  // A-voters rank: A > B > B1..Bk  => A gets 1+k, B gets k
  // B-voters rank: B > B1..Bk > A  => B gets 1+k, A gets 0
  const scoreA = sA * (1 + k);
  const scoreB = sA * k + sB * (1 + k);
  const marginB = scoreB - scoreA;
  const minClonesToFlip = sA <= 0.5 ? 0 : Math.floor((2 * sA - 1) / Math.max(1e-9, 1 - sA)) + 1;
  return { scoreA, scoreB, marginB, bWins: marginB > 1e-12 ? 1 : 0, minClonesToFlip };
}
