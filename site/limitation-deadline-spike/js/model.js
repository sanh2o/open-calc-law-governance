// Pure ES module model for limitation-deadline-spike (strictly aggregate date counts).

export function spikeMetrics(windows) {
  const marEnd = windows.mar_end || 0;
  const qEnd = windows.other_q_end || 0;
  const mEnd = windows.other_m_end || 0;
  const normal = windows.normal || 0;
  const total = marEnd + qEnd + mEnd + normal;
  if (total === 0) {
    return { total: 0, marEnd: 0, marEndShare: 0, marEndDays: 7, expectedShare: 7 / 365, spikeRatio: 0, poissonZ: 0 };
  }
  const marEndDays = 7; // Mar 25-31
  const qEndDays = 3 * 7; // Jun, Sep, Dec last 7 days
  const mEndDays = 8 * 5; // other 8 months last 5 days
  const normalDays = 365 - marEndDays - qEndDays - mEndDays;
  const expectedShare = marEndDays / 365;
  const expectedMarEnd = total * expectedShare;
  const marEndShare = marEnd / total;
  const spikeRatio = expectedMarEnd > 0 ? marEnd / expectedMarEnd : 0;
  const poissonZ = expectedMarEnd > 0 ? (marEnd - expectedMarEnd) / Math.sqrt(expectedMarEnd) : 0;
  return {
    total,
    marEnd,
    qEnd,
    mEnd,
    normal,
    marEndDays,
    qEndDays,
    mEndDays,
    normalDays,
    marEndShare,
    expectedShare,
    expectedMarEnd,
    spikeRatio,
    poissonZ,
    normalDailyRate: normal / normalDays,
    marEndDailyRate: marEnd / marEndDays,
    qEndDailyRate: qEnd / qEndDays,
    mEndDailyRate: mEnd / mEndDays,
  };
}

export function courtWindows(data, courtCode = 'ALL', excludeBatch = false) {
  const key = excludeBatch ? 'windows_nobatch' : 'windows';
  if (courtCode === 'ALL') {
    const agg = { mar_end: 0, other_q_end: 0, other_m_end: 0, normal: 0 };
    for (const c of data.courts) {
      const w = c[key] || c.windows;
      agg.mar_end += w.mar_end || 0;
      agg.other_q_end += w.other_q_end || 0;
      agg.other_m_end += w.other_m_end || 0;
      agg.normal += w.normal || 0;
    }
    return agg;
  }
  const found = data.courts.find((c) => c.court === courtCode) || data.courts[0];
  return found[key] || found.windows;
}

export function monthlyRates(months, excludeBatch = false) {
  const total = months.reduce((a, m) => a + (excludeBatch ? m.n_nobatch : m.n), 0);
  const overallDaily = total / 365;
  return months.map((m) => {
    const n = excludeBatch ? m.n_nobatch : m.n;
    const daily = n / m.days;
    return {
      ...m,
      count: n,
      dailyRate: daily,
      index: overallDaily > 0 ? daily / overallDaily : 0,
      share: total > 0 ? n / total : 0,
    };
  });
}

export function disposalShares(disposalWindows) {
  const out = {};
  for (const [k, w] of Object.entries(disposalWindows)) {
    const known = (w.total || 0) - (w.unspecified || 0);
    out[k] = {
      ...w,
      known,
      disposedPct: known > 0 ? w.disposed / known : 0,
      dismissedPct: known > 0 ? w.dismissed / known : 0,
      allowedPct: known > 0 ? w.allowed / known : 0,
      withdrawnPct: known > 0 ? w.withdrawn / known : 0,
    };
  }
  return out;
}

export function topDays(yearCal, excludeBatch = false, limit = 10) {
  return [...yearCal]
    .map((d) => ({ ...d, count: excludeBatch ? d.n_nobatch : d.n }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function benchSpikeIndex(benches) {
  const expected = 7 / 365;
  return benches
    .map((b) => {
      const share = b.dated > 0 ? b.mar_end / b.dated : 0;
      const ratio = expected > 0 ? share / expected : 0;
      return { ...b, marEndShare: share, spikeRatio: ratio };
    })
    .sort((a, b) => b.spikeRatio - a.spikeRatio);
}
