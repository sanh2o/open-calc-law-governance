export function compute({ unitVal, tariffPct, seaShip, airShip }) {
  const V = Math.max(5, Number(unitVal));
  const t = Math.max(0, Number(tariffPct) / 100);
  const fSea = Math.max(0.2, Number(seaShip));
  const fAir = Math.max(fSea, Number(airShip));
  const brokerFee = 1.50; // amortized formal customs brokerage + MPF per unit
  const containerCost = V + V * t + fSea + brokerFee;
  const parcelCost = V + fAir; // duty-free under de minimis threshold
  const netSavingUsd = containerCost - parcelCost;
  const dutyAvoidedUsd = V * t + brokerFee;
  const breakevenTariffPct = Math.max(0, ((fAir - fSea - brokerFee) / V) * 100);
  return { containerCost, parcelCost, netSavingUsd, dutyAvoidedUsd, breakevenTariffPct };
}
