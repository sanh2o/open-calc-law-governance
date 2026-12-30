export function compute({ popN = 1000, indivVal = 2, unitCost = 10 } = {}) {
  const N = Math.max(1, Number.isFinite(Number(popN)) ? Number(popN) : 1000);
  const a = Math.max(0.2, Number.isFinite(Number(indivVal)) ? Number(indivVal) : 2);
  const mc = Math.max(0.5, Number.isFinite(Number(unitCost)) ? Number(unitCost) : 10);
  // MRS_i = a / G => sum MRS = N*a / G = mc => G* = N*a / mc
  const gOpt = (N * a) / mc;
  const gSolo = a / mc;
  const taxPerCap = (gOpt * mc) / N;
  const ratioToSolo = gOpt / gSolo;
  return { gOpt, gSolo, taxPerCap, ratioToSolo };
}
