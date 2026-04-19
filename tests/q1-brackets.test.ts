import { describe, it, expect } from "vitest";
import { isValidBrackets } from "../src/q1-brackets";

describe("Q1: isValidBrackets", () => {
  it('should return true for "()"', () => {
    expect(isValidBrackets("()")).toBe(true);
  });

  it('should return false for "([]]"', () => {
    expect(isValidBrackets("([]]")).toBe(false);
  });

  it('should return true for "([{}])"', () => {
    expect(isValidBrackets("([{}])")).toBe(true);
  });

  it('should return false for "([[{}]]]"', () => {
    expect(isValidBrackets("([[{}]]]")).toBe(false);
  });

  it('should return false for ")"', () => {
    expect(isValidBrackets(")")).toBe(false);
  });

  it('should return false for "(]}])"', () => {
    expect(isValidBrackets("(]}])")).toBe(false);
  });

  it('should return false for "([)]"', () => {
    expect(isValidBrackets("([)]")).toBe(false);
  });

  it('should return false for "{"', () => {
    expect(isValidBrackets("{")).toBe(false);
  });

  it("should return true for empty string", () => {
    expect(isValidBrackets("")).toBe(true);
  });

  it('should return true for "{[]}"', () => {
    expect(isValidBrackets("{[]}")).toBe(true);
  });

  it('should return false for "((("', () => {
    expect(isValidBrackets("(((")).toBe(false);
  });

  it('should return true for "([]{})"', () => {
    expect(isValidBrackets("([]{})")).toBe(true);
  });
});
