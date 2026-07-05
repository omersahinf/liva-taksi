export const PRICING = {
  baseFare: 200,
  perKm: 14,
  airportSurcharge: 150,
  nightMultiplier: 1.25,
};

export function calculateFare(fromKm: number, toKm: number, isAirport: boolean, isNight: boolean): number {
  const distance = Math.abs(fromKm - toKm);
  let fare = PRICING.baseFare + distance * PRICING.perKm;
  if (isAirport) fare += PRICING.airportSurcharge;
  if (isNight) fare *= PRICING.nightMultiplier;
  return Math.round(fare / 50) * 50;
}

export function calculateDuration(fromKm: number, toKm: number): string {
  const distance = Math.abs(fromKm - toKm);
  const speed = distance < 30 ? 35 : distance < 80 ? 55 : 75;
  const minutes = Math.round((distance / speed) * 60);
  if (minutes < 60) return `${minutes} dk`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} sa` : `${h} sa ${m} dk`;
}
