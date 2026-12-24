export function winterNoonAltDeg(latDeg) {
  return Math.max(0.5, 90 - Math.max(0, Math.min(66.4, Number(latDeg) || 0)) - 23.44);
}
export function shadowLengthM(heightM, latDeg) {
  const rad = (winterNoonAltDeg(latDeg) * Math.PI) / 180;
  return Math.max(1, heightM) / Math.tan(rad);
}
