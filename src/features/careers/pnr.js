// src/features/careers/pnr.js
export function pnrCheckDigit(yyyy, mm, dd, nnn) {
  const yy = String(yyyy).slice(-2).padStart(2, "0");
  const core = `${yy}${String(mm).padStart(2, "0")}${String(dd).padStart(
    2,
    "0"
  )}${String(nnn).padStart(3, "0")}`;
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let n = Number(core[i]);
    if (i % 2 === 0) n *= 2;
    if (n > 9) n -= 9;
    sum += n;
  }
  return (10 - (sum % 10)) % 10;
}
