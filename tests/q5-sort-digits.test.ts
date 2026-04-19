import { describe, it, expect } from "vitest";
import { sortDigitsDesc } from "../src/q5-sort-digits";

describe("Q5: sortDigitsDesc", () => {
  it("should return 8300 for input 3008", () => {
    expect(sortDigitsDesc(3008)).toBe(8300);
  });

  it("should return 9981 for input 1989", () => {
    expect(sortDigitsDesc(1989)).toBe(9981);
  });

  it("should return 9762 for input 2679", () => {
    expect(sortDigitsDesc(2679)).toBe(9762);
  });

  it("should return 9631 for input 9163", () => {
    expect(sortDigitsDesc(9163)).toBe(9631);
  });

  it("should return same number for single digit", () => {
    expect(sortDigitsDesc(7)).toBe(7);
  });

  it("should handle numbers with zeros (8300 => 8300)", () => {
    expect(sortDigitsDesc(8300)).toBe(8300);
  });

  it("should handle all same digits (1111 => 1111)", () => {
    expect(sortDigitsDesc(1111)).toBe(1111);
  });

  it("should return 9 for input 9", () => {
    expect(sortDigitsDesc(9)).toBe(9);
  });

  it("should handle 10 => 10 (digits: 1,0 => sorted: 1,0)", () => {
    expect(sortDigitsDesc(10)).toBe(10);
  });

  it("should handle 1000 => 1000 (trailing zeros stay at end)", () => {
    expect(sortDigitsDesc(1000)).toBe(1000);
  });

  it("should handle 5 digit number 54321 => 54321", () => {
    expect(sortDigitsDesc(54321)).toBe(54321);
  });

  it("should handle 5 digit number 12345 => 54321", () => {
    expect(sortDigitsDesc(12345)).toBe(54321);
  });
});
