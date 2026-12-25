export function hhi(shares) {
  return shares.reduce((acc, s) => acc + s * s, 0);
}
export function mergerDelta(s1, s2) {
  return 2 * s1 * s2;
}
export function postMergerHHI(shares, i, j) {
  const pre = hhi(shares);
  const delta = mergerDelta(shares[i], shares[j]);
  return { pre, delta, post: pre + delta };
}
export function dojFlag(post, delta) {
  if (post > 1800 && delta > 100) return 'Presumed anti-competitive (2023 DOJ/FTC)';
  if (post > 1800) return 'Highly concentrated (modest Δ)';
  if (post > 1000 && delta > 100) return 'Moderately concentrated (review)';
  return 'Unconcentrated / below trigger';
}
