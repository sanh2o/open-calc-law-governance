export function compute({ log10Rmp, dbMillions, priorInDbPct }) {
  const m = Math.max(4, Math.min(14, Number(log10Rmp)));
  const rmp = Math.pow(10, -m);
  const N = Math.max(0.1, Number(dbMillions)) * 1e6;
  const pi = Math.max(0.01, Math.min(0.99, Number(priorInDbPct) / 100));
  const expFalseMatches = N * rmp;
  // Probability at least one innocent person in DB matches: 1 - exp(-N*p)
  const pAnyFalseHit = 1 - Math.exp(-expFalseMatches);
  // Posterior probability that a random matching suspect from the trawl is innocent:
  // Guilty contributes weight pi (1 match); innocent DB contributes expected (1-pi)*N*p matches
  const postInnocent = ((1 - pi) * expFalseMatches) / (pi + (1 - pi) * expFalseMatches);
  const postGuilty = 1 - postInnocent;
  return { expFalseMatches, pAnyFalseHit, postInnocent, postGuilty };
}
