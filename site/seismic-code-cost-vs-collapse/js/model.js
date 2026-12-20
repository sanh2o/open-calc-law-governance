export function seismicRoi(d, z, { flatPrice = d.flat_price_usd } = {}) {
  const buildUsd = flatPrice * d.build_share_frac;
  const extraUsd = buildUsd * (z.extra_build_pct / 100);
  const flatPriceAddPct = (extraUsd / flatPrice) * 100;
  const prob50Yr = 1 - Math.pow(1 - z.ann_prob_pct / 100, d.horizon_yrs);
  const expLossAvoidedUsd = prob50Yr * buildUsd * 0.9; // 90% loss cut
  const bcr = expLossAvoidedUsd / Math.max(1, extraUsd);
  return { ...z, extraUsd, flatPriceAddPct, prob50YrPct: prob50Yr * 100, expLossAvoidedUsd, bcr };
}
