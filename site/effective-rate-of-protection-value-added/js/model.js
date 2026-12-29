export function compute({ tf, ti, inputShare }) {
  const tF = Number(tf) / 100;
  const tI = Number(ti) / 100;
  const a = Math.max(0, Math.min(0.95, Number(inputShare) / 100));
  const freeVA = 1 - a;
  const protectedVA = (1 + tF) - a * (1 + tI);
  const erp = (protectedVA - freeVA) / freeVA;
  const ampRatio = tF !== 0 ? erp / tF : 0;
  return { freeVA, protectedVA, erp, ampRatio };
}
