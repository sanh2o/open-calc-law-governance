export function itcFloat(d, delayDays, { ratePct = d.interest_pct, gstPct = d.gst_rate_pct } = {}) {
  const annualGstL = d.annual_spend_cr * 100 * (gstPct / 100);
  const trappedL = annualGstL * (delayDays / 365);
  const interestCostL = trappedL * (ratePct / 100);
  const effTaxAddPct = (interestCostL / (d.annual_spend_cr * 100)) * 100;
  return { delayDays, annualGstL, trappedL, interestCostL, effTaxAddPct };
}
