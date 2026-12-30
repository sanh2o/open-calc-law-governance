export function compute({ seats = 5, delta = 0.90 } = {}) {
  const N = Math.max(3, Math.round(Number.isFinite(Number(seats)) ? Number(seats) : 5));
  const oddN = N % 2 === 0 ? N + 1 : N;
  const d = Math.max(0.05, Math.min(0.99, Number.isFinite(Number(delta)) ? Number(delta) : 0.90));
  const allies = (oddN - 1) / 2;
  const contVal = 100 / oddN;
  const allyShare = d * contVal;
  const proposerShare = 100 - allies * allyShare;
  return { proposerShare, allyShare, allies, totalPaidAllies: allies * allyShare };
}
