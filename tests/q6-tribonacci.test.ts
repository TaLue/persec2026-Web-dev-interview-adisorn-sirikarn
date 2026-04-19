import { describe, it, expect } from "vitest";
import { tribonacci } from "../src/q6-tribonacci";

describe("Q6: tribonacci", () => {
  it("f([1, 3, 5], 5) => [1, 3, 5, 9, 17]", () => {
    expect(tribonacci([1, 3, 5], 5)).toEqual([1, 3, 5, 9, 17]);
  });

  it("f([2, 2, 2], 3) => [2, 2, 2]", () => {
    expect(tribonacci([2, 2, 2], 3)).toEqual([2, 2, 2]);
  });

  it("f([10, 10, 10], 4) => [10, 10, 10, 30]", () => {
    expect(tribonacci([10, 10, 10], 4)).toEqual([10, 10, 10, 30]);
  });

  it("f([1, 1, 1], 6) => [1, 1, 1, 3, 5, 9]", () => {
    expect(tribonacci([1, 1, 1], 6)).toEqual([1, 1, 1, 3, 5, 9]);
  });

  it("f([2, 3, 1], 6) => [2, 3, 1, 6, 10, 17] (correct math)", () => {
    expect(tribonacci([2, 3, 1], 6)).toEqual([2, 3, 1, 6, 10, 17]);
  });

  it("f([1, 2, 3], 0) => []", () => {
    expect(tribonacci([1, 2, 3], 0)).toEqual([]);
  });

  it("f([5], 5) should work with partial start", () => {
    expect(tribonacci([5], 5)).toEqual([5, 5, 10, 20, 35]);
  });

  it("f([], 5) should work with empty start", () => {
    expect(tribonacci([], 5)).toEqual([0, 0, 0, 0, 0]);
  });

  it("f([1, 2, 3], 2) => [1, 2]", () => {
    expect(tribonacci([1, 2, 3], 2)).toEqual([1, 2]);
  });

  it("f([5, 2, 0], 1) => [5]", () => {
    expect(tribonacci([5, 2, 0], 1)).toEqual([5]);
  });

  it("f([3, 4, 1], 6) => [3, 4, 1, 8, 13, 22]", () => {
    expect(tribonacci([3, 4, 1], 6)).toEqual([3, 4, 1, 8, 13, 22]);
  });

  it("f([5, 2, 0], 3) => [5, 2, 0] (n equals start length)", () => {
    expect(tribonacci([5, 2, 0], 3)).toEqual([5, 2, 0]);
  });

  it("f([1, 2], 5) should work with 2-element start", () => {
    expect(tribonacci([1, 2], 5)).toEqual([1, 2, 3, 6, 11]);
  });
});
