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

function _run(input: any) {
  if (typeof input !== "object" || input === null) return INVALID;
  if (typeof input.number !== "number") return INVALID;
  if (typeof input.negNumber !== "number") return INVALID;
  if (typeof input.maxNumber !== "number") return INVALID;
  if (typeof input.string !== "string") return INVALID;
  if (typeof input.longString !== "string") return INVALID;
  if (typeof input.boolean !== "boolean") return INVALID;
  const dn = input.deeplyNested;
  if (typeof dn !== "object" || dn === null) return INVALID;
  if (typeof dn.foo !== "string") return INVALID;
  if (typeof dn.num !== "number") return INVALID;
  if (typeof dn.bool !== "boolean") return INVALID;
  return {
    number: input.number,
    negNumber: input.negNumber,
    maxNumber: input.maxNumber,
    string: input.string,
    longString: input.longString,
    boolean: input.boolean,
    deeplyNested: { foo: dn.foo, num: dn.num, bool: dn.bool },
  };
}

