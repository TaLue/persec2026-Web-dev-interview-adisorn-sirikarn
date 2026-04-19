import { describe, it, expect } from "vitest";
import { autocomplete } from "../src/q3-autocomplete";

describe("Q3: autocomplete", () => {
  it('should return ["Think", "Mother"] for search="th", maxResult=2', () => {
    expect(
      autocomplete("th", ["Mother", "Think", "Worthy", "Apple", "Android"], 2)
    ).toEqual(["Think", "Mother"]);
  });

  it('should return all 3 results when maxResult=3', () => {
    expect(
      autocomplete("th", ["Mother", "Think", "Worthy", "Apple", "Android"], 3)
    ).toEqual(["Think", "Mother", "Worthy"]);
  });

  it("starts-with should come before middle", () => {
    const result = autocomplete("ap", ["Ketchup", "Apple", "Laptop"], 10);
    expect(result[0]).toBe("Apple");
  });

  it("middle should come before ends-with", () => {
    const result = autocomplete("at", ["Cat", "Lateral", "Batman"], 10);
    expect(result[0]).not.toBe("Cat");
    expect(result[result.length - 1]).toBe("Cat");
  });

  it("should be case insensitive", () => {
    expect(autocomplete("TH", ["Mother", "Think", "Worthy"], 10)).toEqual([
      "Think",
      "Mother",
      "Worthy",
    ]);
  });

  it("should return empty array when no match", () => {
    expect(autocomplete("xyz", ["Apple", "Mango", "Banana"], 5)).toEqual([]);
  });

  it("should return empty array when maxResult=0", () => {
    expect(autocomplete("a", ["Apple", "Mango"], 0)).toEqual([]);
  });

  it("should return all matches when maxResult > matches count", () => {
    expect(autocomplete("ap", ["Apple", "Map"], 100)).toEqual(["Apple", "Map"]);
  });
});
