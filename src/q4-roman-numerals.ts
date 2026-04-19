const ROMAN_TABLE: Array<[number, string]> = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function toRoman(num: number): string {
  if (num <= 0 || !Number.isInteger(num)) {
    throw new Error("Input must be a positive integer");
  }

  let result = "";
  let remaining = num;

  for (const [value, symbol] of ROMAN_TABLE) {
    while (remaining >= value) {
      result += symbol;
      remaining -= value;
    }
  }

  return result;
}

export function fromRoman(roman: string): number {
  const romanValues: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let result = 0;
  const upper = roman.toUpperCase();

  for (let i = 0; i < upper.length; i++) {
    const current = romanValues[upper[i]];
    const next = romanValues[upper[i + 1]];

    if (current === undefined) {
      throw new Error(`Invalid Roman Numeral character: ${upper[i]}`);
    }

    if (next !== undefined && current < next) {
      result -= current;
    } else {
      result += current;
    }
  }

  return result;
}
