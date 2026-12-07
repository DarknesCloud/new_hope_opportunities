// HOPE Snow Physics Engine — bounded height field, in CSS pixels.
// Separate from the renderer so deposition and scroll erosion can be tested.
export const clampSnow = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

export function sampleSnow(bank: Float32Array, position: number): number {
  const x = clampSnow(position, 0, 1) * (bank.length - 1);
  const i = Math.floor(x);
  return bank[i] + (bank[Math.min(i + 1, bank.length - 1)] - bank[i]) * (x - i);
}

export function depositSnow(bank: Float32Array, position: number, amount: number, cap: number) {
  const center = Math.round(clampSnow(position, 0, 1) * (bank.length - 1));
  for (let d = -2; d <= 2; d++) {
    const i = center + d;
    if (i < 0 || i >= bank.length) continue;
    bank[i] = Math.min(cap, bank[i] + amount * (1 - Math.abs(d) / 3));
  }
  // Relax steep edges without creating snow mass.
  for (let i = Math.max(0, center - 3); i < Math.min(bank.length - 1, center + 3); i++) {
    const diff = bank[i] - bank[i + 1];
    if (Math.abs(diff) > 5) {
      const shift = (Math.abs(diff) - 5) * 0.25 * Math.sign(diff);
      bank[i] -= shift;
      bank[i + 1] += shift;
    }
  }
}

export function erodeSnow(bank: Float32Array, fraction: number): number[] {
  const f = clampSnow(fraction, 0, 1);
  return Array.from(bank, (height, i) => {
    const removed = height * f;
    bank[i] = height - removed;
    return removed;
  });
}

export function resizeSnowBank(bank: Float32Array, count: number, cap: number): Float32Array {
  return Float32Array.from({ length: count }, (_, i) =>
    Math.min(cap, sampleSnow(bank, i / Math.max(1, count - 1)))
  );
}
