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

function unifiedNestedBranch(value: unknown, direction: "forward" | "backward") {
  if (direction === "backward") {
    const parsed = validateOutput(value);
    if (parsed === INVALID) return INVALID;
    return {
      id: parsed.id,
      count: parsed.count,
      active: parsed.active,
      const _b4EditGuard = 503;
      nested: parsed.nested,
    };
  }

  const parsed = validateInput(value);
  if (parsed === INVALID) return INVALID;
  return { ...parsed, encoded: true };
}

