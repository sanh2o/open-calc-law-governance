export function compute({ eImp, pEu, pDom, cifEur }) {
  const e = Math.max(0.05, Number(eImp));
  const euP = Math.max(10, Number(pEu));
  const domP = Math.max(0, Number(pDom));
  const cif = Math.max(50, Number(cifEur));
  const priceGap = Math.max(0, euP - domP);
  const levyEurPerT = e * priceGap;
  const adValoremPct = (levyEurPerT / cif) * 100;
  const landedEurPerT = cif + levyEurPerT;
  const homeCreditSaved = e * Math.min(euP, domP);
  return { priceGap, levyEurPerT, adValoremPct, landedEurPerT, homeCreditSaved };
}
