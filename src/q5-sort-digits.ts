export function sortDigitsDesc(n: number): number {
  if (n <= 0 || !Number.isInteger(n)) {
    throw new Error("Input must be a positive integer");
  }

  const sorted = String(n)
    .split("")
    .sort((a, b) => Number(b) - Number(a))
    .join("");

  return Number(sorted);
}
