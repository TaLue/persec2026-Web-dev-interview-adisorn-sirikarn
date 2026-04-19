import { describe, it, expect } from "vitest";
import { toRoman, fromRoman } from "../src/q4-roman-numerals";

describe("Q4: toRoman (Int -> Roman)", () => {
  it("should convert 1989 => MCMLXXXIX", () => {
    expect(toRoman(1989)).toBe("MCMLXXXIX");
  });

  it("should convert 2000 => MM", () => {
    expect(toRoman(2000)).toBe("MM");
  });

  it("should convert 68 => LXVIII", () => {
    expect(toRoman(68)).toBe("LXVIII");
  });

  it("should convert 109 => CIX", () => {
    expect(toRoman(109)).toBe("CIX");
  });

  it("should convert 1 => I", () => {
    expect(toRoman(1)).toBe("I");
  });

  it("should convert 4 => IV", () => {
    expect(toRoman(4)).toBe("IV");
  });

  it("should convert 9 => IX", () => {
    expect(toRoman(9)).toBe("IX");
  });

  it("should convert 40 => XL", () => {
    expect(toRoman(40)).toBe("XL");
  });

  it("should convert 900 => CM", () => {
    expect(toRoman(900)).toBe("CM");
  });

  it("should convert 3999 => MMMCMXCIX", () => {
    expect(toRoman(3999)).toBe("MMMCMXCIX");
  });
});

describe("Q4: fromRoman (Roman -> Int)", () => {
  it("should convert MCMLXXXIX => 1989", () => {
    expect(fromRoman("MCMLXXXIX")).toBe(1989);
  });

  it("should convert MM => 2000", () => {
    expect(fromRoman("MM")).toBe(2000);
  });

  it("should convert LXVIII => 68", () => {
    expect(fromRoman("LXVIII")).toBe(68);
  });

  it("should convert CIX => 109", () => {
    expect(fromRoman("CIX")).toBe(109);
  });

  it("should convert I => 1", () => {
    expect(fromRoman("I")).toBe(1);
  });

  it("should convert IV => 4", () => {
    expect(fromRoman("IV")).toBe(4);
  });

  it("should convert IX => 9", () => {
    expect(fromRoman("IX")).toBe(9);
  });

  it("should convert MMMCMXCIX => 3999", () => {
    expect(fromRoman("MMMCMXCIX")).toBe(3999);
  });

  it("should round-trip: toRoman -> fromRoman", () => {
    for (const n of [1, 4, 9, 14, 40, 90, 400, 900, 1994, 2024]) {
      expect(fromRoman(toRoman(n))).toBe(n);
    }
  });

  it("should handle lowercase Roman Numeral input", () => {
    expect(fromRoman("mcmlxxxix")).toBe(1989);
    expect(fromRoman("mm")).toBe(2000);
    expect(fromRoman("iv")).toBe(4);
  });
});
