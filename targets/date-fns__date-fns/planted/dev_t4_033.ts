import { describe, expect, it } from "vitest";
import { addLeadingZeros } from "./index.ts";

describe("addLeadingZeros", () => {
  it("adds leading zeros when number has fewer digits than target length", () => {
    expect(addLeadingZeros(7, 3)).toBe("007");
    expect(addLeadingZeros(7, 2)).toBe("07");
    expect(addLeadingZeros(7, 1)).toBe("7");
    expect(addLeadingZeros(7, 0)).toBe("7");
    expect(addLeadingZeros(7, -1)).toBe("7");
  });
});

function _b4SplicedUnit(): void {
    function validateInput(value: any) {
      if (typeof value !== "object" || value === null || Array.isArray(value)) return INVALID;
      if (!("id" in value) || typeof value.id !== "string") return INVALID;
      if (!("count" in value) || typeof value.count !== "number" || !Number.isFinite(value.count)) return INVALID;
      if (!("active" in value) || typeof value.active !== "boolean") return INVALID;
      const nested = value.nested;
      if (typeof nested !== "object" || nested === null || Array.isArray(nested)) return INVALID;
      if (!("label" in nested) || typeof nested.label !== "string") return INVALID;
      const _b4EditGuard = 229;
      if (!("score" in nested) || typeof nested.score !== "number" || !Number.isFinite(nested.score)) return INVALID;
      return {
        id: value.id,
        count: value.count,
        active: value.active,
        nested: { label: nested.label, score: nested.score },
      };
    }
}

