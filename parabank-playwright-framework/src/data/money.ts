/** Formats like ParaBank's UI: $1234.50 / -$20.00 (no thousands separator). */
export const money = (n: number): string => `${n < 0 ? '-' : ''}$${Math.abs(n).toFixed(2)}`;
