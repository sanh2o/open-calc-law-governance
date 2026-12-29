export function compute({ buyPriceK, growthPct, capPct, tenureYrs }) {
  const V0 = Math.max(100, Number(buyPriceK)) * 1000;
  const g = Math.max(0, Number(growthPct) / 100);
  const c = Math.max(0, Number(capPct) / 100);
  const t = Math.max(1, Number(tenureYrs));
  const nomRate = 0.01; // 1.0% statutory tax rate
  const mktVal = V0 * Math.pow(1 + g, t);
  const assVal = V0 * Math.pow(1 + Math.min(g, c), t);
  const taxMultiple = mktVal / assVal;
  const ownerEffRatePct = (nomRate / taxMultiple) * 100;
  const ownerTaxUsd = assVal * nomRate;
  const buyerTaxUsd = mktVal * nomRate;
  const lockInGapUsd = buyerTaxUsd - ownerTaxUsd;
  return { taxMultiple, ownerEffRatePct, ownerTaxUsd, buyerTaxUsd, lockInGapUsd };
}
