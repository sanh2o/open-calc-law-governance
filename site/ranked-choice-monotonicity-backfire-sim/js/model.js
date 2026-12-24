export function runIrv(deltaShift = 0, abc = 6, bca = 6, cab = 5) {
  const d = Math.max(0, Math.min(bca - 1, Math.floor(deltaShift)));
  const a1 = abc + d, b1 = bca - d, c1 = cab;
  // Eliminate smallest first-place candidate
  let elim = 'C';
  if (b1 < c1 && b1 <= a1) elim = 'B';
  else if (a1 < b1 && a1 < c1) elim = 'A';
  let finalA = 0, finalB = 0, finalC = 0;
  let winner = 'A';
  if (elim === 'C') {
    finalA = a1 + c1; finalB = b1; winner = finalA >= finalB ? 'A' : 'B';
  } else if (elim === 'B') {
    finalA = a1; finalC = c1 + b1; winner = finalA >= finalC ? 'A' : 'C';
  } else {
    finalB = b1 + a1; finalC = c1; winner = finalB >= finalC ? 'B' : 'C';
  }
  return { a1, b1, c1, elim, finalA, finalB, finalC, winner };
}
