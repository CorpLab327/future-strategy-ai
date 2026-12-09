import { describe, expect, it } from "vitest";
import { productCategoryLine, PRODUCT_CATEGORIES } from "./enquiryCategory";

describe("required enquiry product category", () => {
  it("rejects an empty category", () => expect(() => productCategoryLine("")).toThrow());
  it("rejects categories outside the five allowed choices", () => expect(() => productCategoryLine("invalid")).toThrow());
  it("offers exactly the five requested categories", () => expect(PRODUCT_CATEGORIES).toEqual(["robot", "physical-ai", "smart-device", "module", "not-sure"]));
  for (const [value, label] of [["robot", "Robot"], ["physical-ai", "Physical AI device"], ["smart-device", "Smart / connected device"], ["module", "Module or component"], ["not-sure", "Not sure yet"]]) {
    it(`includes ${label} in the stored and emailed enquiry`, () => expect(productCategoryLine(value)).toBe(`What are you building?: ${label}`));
  }
});