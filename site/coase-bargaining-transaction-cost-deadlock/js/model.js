export function compute({ harm, abate, parties, feePerParty }) {
  const grossSurplus = Number(harm) - Number(abate);
  const txCost = Math.max(0, Number(parties)) * Math.max(0, Number(feePerParty));
  const netSurplus = grossSurplus - txCost;
  const maxParties = feePerParty > 0 && grossSurplus > 0 ? Math.floor(grossSurplus / feePerParty) : 0;
  return { grossSurplus, txCost, netSurplus, dealOccurs: netSurplus > 0 ? 1 : 0, maxParties };
}
