import { describe, it, expect } from "vitest";
import { naturalSort } from "../src/q2-natural-sort";

describe("Q2: naturalSort", () => {
  // ตัวอย่างจากโจทย์
  it('should sort ["TH19", "SG20", "TH2"] correctly', () => {
    expect(naturalSort(["TH19", "SG20", "TH2"])).toEqual(["SG20", "TH2", "TH19"]);
  });

  it('should sort ["TH10", "TH3Netflix", "TH1", "TH7"] correctly', () => {
    expect(naturalSort(["TH10", "TH3Netflix", "TH1", "TH7"])).toEqual([
      "TH1",
      "TH3Netflix",
      "TH7",
      "TH10",
    ]);
  });

  // กรณีเพิ่มเติม
  it("should handle single element array", () => {
    expect(naturalSort(["TH5"])).toEqual(["TH5"]);
  });

  it("should handle already sorted array", () => {
    expect(naturalSort(["A1", "A2", "A10"])).toEqual(["A1", "A2", "A10"]);
  });

  it("should sort purely alphabetical strings", () => {
    expect(naturalSort(["Zebra", "Apple", "Mango"])).toEqual([
      "Apple",
      "Mango",
      "Zebra",
    ]);
  });

  it("should not mutate original array", () => {
    const original = ["TH19", "SG20", "TH2"];
    naturalSort(original);
    expect(original).toEqual(["TH19", "SG20", "TH2"]);
  });

  it("should return empty array for empty input", () => {
    expect(naturalSort([])).toEqual([]);
  });

  it("should sort numeric-prefix strings correctly (10 vs 2)", () => {
    // ทดสอบ natural sort: "item2" ควรมาก่อน "item10"
    expect(naturalSort(["item10", "item2", "item1"])).toEqual([
      "item1",
      "item2",
      "item10",
    ]);
  });
});
