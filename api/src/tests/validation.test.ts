import { describe, expect, it } from "vitest";
import {
  normalizeSlug,
  normalizeTextArray,
  optionalHttpUrl,
  requiredText,
  validateEmail,
  validateYear,
} from "../helpers/validation.js";

describe("content validation", () => {
  it("normalizes slugs and rejects unsafe values", () => {
    expect(normalizeSlug("  Forma-Architects ")).toBe("forma-architects");
    expect(() => normalizeSlug("forma architects")).toThrow("Slugs must");
    expect(() => normalizeSlug("../secret")).toThrow("Slugs must");
  });

  it("normalizes arrays and removes duplicates", () => {
    expect(
      normalizeTextArray([" Design ", "Development", "Design", ""]),
    ).toEqual(["Design", "Development"]);
  });

  it("allows only http and https external URLs", () => {
    expect(optionalHttpUrl("https://example.com/work", "URL")).toBe(
      "https://example.com/work",
    );
    expect(() => optionalHttpUrl("javascript:alert(1)", "URL")).toThrow(
      "http or https",
    );
    expect(optionalHttpUrl("", "URL")).toBeNull();
  });

  it("validates required fields, emails, and years", () => {
    expect(requiredText("  A considered title  ", "Title")).toBe(
      "A considered title",
    );
    expect(() => requiredText("   ", "Title")).toThrow("Title is required");
    expect(validateEmail(" Hello@Example.com ")).toBe("hello@example.com");
    expect(validateYear(2026)).toBe(2026);
    expect(() => validateYear(1999)).toThrow("Year must");
  });
});
