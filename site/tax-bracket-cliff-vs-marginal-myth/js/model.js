export function slabTax(income, slabs, withCliff = false) {
  const y = Math.max(0, Number(income) || 0);
  let tax = 0;
  for (const s of slabs) {
    if (y > s.lo) tax += (Math.min(y, s.hi) - s.lo) * s.rate;
  }
  if (withCliff && y > 60000) tax += 2000; // illustrative binary rebate lost at 60k
  return tax;
}
export function marginalRate(income, slabs) {
  const y = Math.max(0, Number(income) || 0);
  for (const s of slabs) {
    if (y <= s.hi) return s.rate;
  }
  return slabs[slabs.length - 1].rate;
}
export function netPay(income, slabs, withCliff = false) {
  return Math.max(0, income) - slabTax(income, slabs, withCliff);
}
