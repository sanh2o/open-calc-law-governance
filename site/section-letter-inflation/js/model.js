// Pure ES module model for section-letter-inflation (Income-tax Act 1961 vs 2025).

export function actSummary(data) {
  const a61 = data.acts.a61;
  const a25 = data.acts.a25;
  const pctReductionSections = 1 - a25.total_sections / a61.total_sections;
  const pctReductionUnits = 1 - a25.total_units / a61.total_units;
  const annualRate61 = a61.lettered / (2026 - 1961); // 65 years
  const letteredPerBase = a61.lettered / a61.base_numeric;
  return {
    a61,
    a25,
    pctReductionSections,
    pctReductionUnits,
    annualRate61,
    letteredPerBase,
    unitsPerSection61: a61.total_units / a61.total_sections,
    unitsPerSection25: a25.total_units / a25.total_sections,
  };
}

export function depthBreakdown(data) {
  const d = data.a61_depth;
  const total = d.d0 + d.d1 + d.d2 + d.d3 + d.d4p;
  return [
    { key: 'd0', label: 'Base numeric (e.g. 80)', count: d.d0, share: d.d0 / total },
    { key: 'd1', label: '1 letter (e.g. 80C)', count: d.d1, share: d.d1 / total },
    { key: 'd2', label: '2 letters (e.g. 80CC)', count: d.d2, share: d.d2 / total },
    { key: 'd3', label: '3 letters (e.g. 80CCD)', count: d.d3, share: d.d3 / total },
    { key: 'd4p', label: '4+ letters (e.g. 115ACA)', count: d.d4p, share: d.d4p / total },
  ];
}

export function chapterInflation(chapters) {
  return chapters
    .map((c) => {
      const lettered = c.d1 + c.d2 + c.d3 + c.d4p;
      return {
        ...c,
        lettered,
        letteredShare: c.total > 0 ? lettered / c.total : 0,
        inflationFactor: c.base > 0 ? c.total / c.base : lettered > 0 ? c.total : 1,
        hasOnlyLettered: c.base === 0 && lettered > 0,
      };
    })
    .sort((a, b) => b.lettered - a.lettered || b.total - a.total);
}

/**
 * Project how the Income-tax Act, 2025 refills with lettered insertions
 * at a chosen annual insertion rate (sections/year).
 */
export function projectRefill({
  startSections = 537,
  startLettered = 1,
  annualInsertions = 9.29,
  horizonYears = 40,
  targetLetteredShare = 0.5,
} = {}) {
  const rate = Math.max(0, Number(annualInsertions) || 0);
  const base = Math.max(1, startSections - startLettered);
  const series = [];
  let yearsToTarget = null;
  let yearsTo914 = null;
  for (let y = 0; y <= horizonYears; y++) {
    const lettered = startLettered + rate * y;
    const total = base + lettered;
    const share = lettered / total;
    if (yearsToTarget === null && share >= targetLetteredShare) yearsToTarget = y;
    if (yearsTo914 === null && total >= 914) yearsTo914 = y;
    series.push({ yearOffset: y, year: 2025 + y, base, lettered, total, share });
  }
  const exactTarget =
    rate > 0 && targetLetteredShare < 1 && targetLetteredShare > 0
      ? Math.max(0, ((targetLetteredShare * base) / (1 - targetLetteredShare) - startLettered) / rate)
      : null;
  const exact914 = rate > 0 ? Math.max(0, (914 - startSections) / rate) : null;
  return { series, yearsToTarget, yearsTo914, exactTarget, exact914 };
}

export function clusterConcentration(topClusters, totalLettered) {
  let cum = 0;
  return topClusters.map((cl) => {
    cum += cl.count;
    return {
      ...cl,
      share: totalLettered > 0 ? cl.count / totalLettered : 0,
      cumShare: totalLettered > 0 ? cum / totalLettered : 0,
    };
  });
}
