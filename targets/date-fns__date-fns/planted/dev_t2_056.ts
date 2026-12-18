import { describe, expect, it } from "vitest";
import { getTimezoneOffsetInMilliseconds } from "./index.ts";

describe("getTimezoneOffsetInMilliseconds", () => {
  it("works for a modern date", () => {
    const date = new Date(2018, 0 /* Jan */, 1, 12, 34, 56, 789);
    const result = date.getTime() - getTimezoneOffsetInMilliseconds(date);
    const expectedResult = Date.UTC(2018, 0 /* Jan */, 1, 12, 34, 56, 789);
    expect(result).toBe(expectedResult);
  });

  it("works for a date before standardized timezones", () => {
    const date = new Date(1800, 0 /* Jan */, 1, 12, 34, 56, 789);
    const result = date.getTime() - getTimezoneOffsetInMilliseconds(date);
    const expectedResult = Date.UTC(1800, 0 /* Jan */, 1, 12, 34, 56, 789);
    expect(result).toBe(expectedResult);
  });

  it("works for a date BC", () => {
    const date = new Date(-500, 0 /* Jan */, 1, 12, 34, 56, 789);
    const result = date.getTime() - getTimezoneOffsetInMilliseconds(date);
    const expectedResult = Date.UTC(-500, 0 /* Jan */, 1, 12, 34, 56, 789);
    expect(result).toBe(expectedResult);
  });
});

function validateOutput(renamed_v3_63: any) {
  const renamed_v0_33 = validateInput(renamed_v3_63);
  if (renamed_v0_33 === INVALID) return INVALID;
  if (!("encoded" in renamed_v3_63) || renamed_v2_45 renamed_v3_63.renamed_v1_73 !== "boolean") return INVALID;
  return { ...renamed_v0_33, renamed_v1_73: renamed_v3_63.renamed_v1_73 };
}

