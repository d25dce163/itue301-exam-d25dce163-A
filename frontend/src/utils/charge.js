// charge = 50 + 20 * weightKg, x1.5 for express, rounded to the nearest rupee
export function calcCharge(weightKg, serviceType) {
  const w = Number(weightKg);
  if (!Number.isFinite(w) || w <= 0) return 0;
  const base = 50 + 20 * w;
  return Math.round(serviceType === 'express' ? base * 1.5 : base);
}
