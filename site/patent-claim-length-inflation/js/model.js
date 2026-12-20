export function patentStats(decades) {
  const first = decades[0], last = decades[decades.length - 1];
  const wordMult = last.words_claim / first.words_claim;
  const claimMult = last.claims / first.claims;
  const pendDiffMo = last.pend_mo - first.pend_mo;
  const totalWordsIndex = (last.words_claim * last.claims) / (first.words_claim * first.claims);
  return { first, last, wordMult, claimMult, pendDiffMo, totalWordsIndex };
}
