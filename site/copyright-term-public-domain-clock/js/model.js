export function pdYear(r, refYear = 1950) {
  const enterYear = refYear + r.yrs + 1;
  const addedVs1790 = r.yrs - 28;
  return { ...r, refYear, enterYear, addedVs1790 };
}
