export function adjustedWinner(a, b) {
  const n = a.length;
  const shareA = new Array(n).fill(0);
  let totA = 0, totB = 0;
  for (let i = 0; i < n; i++) {
    if (a[i] >= b[i]) { shareA[i] = 1; totA += a[i]; }
    else { shareA[i] = 0; totB += b[i]; }
  }
  let splitIdx = -1;
  if (totA !== totB) {
    const aRich = totA > totB;
    const candidates = [];
    for (let i = 0; i < n; i++) {
      if ((aRich && shareA[i] === 1) || (!aRich && shareA[i] === 0)) {
        const ratio = aRich ? a[i] / Math.max(1e-9, b[i]) : b[i] / Math.max(1e-9, a[i]);
        candidates.push({ i, ratio });
      }
    }
    candidates.sort((x, y) => x.ratio - y.ratio);
    for (const c of candidates) {
      const i = c.i;
      if (aRich) {
        if (totA - a[i] >= totB + b[i]) {
          shareA[i] = 0; totA -= a[i]; totB += b[i];
        } else {
          const x = (totA - totB) / (a[i] + b[i]);
          shareA[i] = 1 - x;
          totA -= x * a[i]; totB += x * b[i];
          splitIdx = i; break;
        }
      } else {
        if (totB - b[i] >= totA + a[i]) {
          shareA[i] = 1; totB -= b[i]; totA += a[i];
        } else {
          const x = (totB - totA) / (a[i] + b[i]);
          shareA[i] = x;
          totA += x * a[i]; totB -= x * b[i];
          splitIdx = i; break;
        }
      }
    }
  }
  return { shareA, totA, totB, splitIdx };
}
