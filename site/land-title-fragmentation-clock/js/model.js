export function gensToMicro(startHa, k, minViableHa = 1.0) {
  const gens = Math.log(startHa / minViableHa) / Math.log(k);
  const after3 = startHa / (k ** 3);
  const yrs = gens * 27; // ~27 yrs/gen
  return { k, gens, after3, yrs };
}
