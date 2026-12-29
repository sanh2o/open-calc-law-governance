export function compute({ wtp, margCost, firms }) {
  const a = Math.max(20, Number(wtp));
  const c = Math.max(1, Math.min(a - 5, Number(margCost)));
  const N = Math.max(1, Math.round(Number(firms)));
  const pMono = (a + c) / 2;
  const eqPrice = (a + N * c) / (N + 1);
  const priceDropPct = (1 - eqPrice / pMono) * 100;
  const markupRatio = eqPrice / c;
  // Consumer surplus scales with Q^2 where Q(N)/Q(1) = 2N/(N+1)
  const csMult = Math.pow((2 * N) / (N + 1), 2);
  return { eqPrice, pMono, priceDropPct, markupRatio, csMult };
}
