export function compute({ cheatGain, detectProb, fine }) {
  const g = Math.max(1, Number(cheatGain));
  const p = Math.max(0.01, Math.min(1, Number(detectProb)));
  const f = Math.max(0, Number(fine));
  const expectedPenalty = p * f;
  const netCheatEv = g - expectedPenalty;
  const minFineNeeded = g / p;
  const minDetectNeeded = f > 0 ? Math.min(1, g / f) : 1;
  return { expectedPenalty, netCheatEv, minFineNeeded, minDetectNeeded };
}
