export function bayesMatrix(prev, sens, spec, n = 1000) {
  const pos = prev * n;
  const neg = n - pos;
  const tp = pos * sens;
  const fn = pos - tp;
  const tn = neg * spec;
  const fp = neg - tn;
  const flagged = tp + fp;
  const ppv = flagged > 0 ? tp / flagged : 0;
  const fdr = 1 - ppv;
  return { tp, fn, tn, fp, flagged, ppv, fdr, accuracy: (tp + tn) / n };
}
