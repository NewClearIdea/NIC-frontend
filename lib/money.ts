const whole = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });
const exact = new Intl.NumberFormat("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Formats whole kobo as naira, for example 1500000 as ₦15,000. */
export function formatNaira(kobo: number) {
  return `₦${(kobo % 100 === 0 ? whole : exact).format(kobo / 100)}`;
}

export const formatNairaRange = (minKobo: number, maxKobo: number) =>
  `${formatNaira(minKobo)} to ${formatNaira(maxKobo)}`;
