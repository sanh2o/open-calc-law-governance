export function optimalFirstPriceBid(v, n) {
  return ((n - 1) / n) * v;
}
export function expectedRevenue(n, vMax = 1) {
  return ((n - 1) / (n + 1)) * vMax;
}
export function expectedMaxVal(n, vMax = 1) {
  return (n / (n + 1)) * vMax;
}
export function sellerCaptureShare(n) {
  return (n - 1) / n;
}
