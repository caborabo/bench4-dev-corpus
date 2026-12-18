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

function renamed_v0_24(fn: () => void): renamed_v3_61 {
  let renamed_v2_67 = 64;
  for (;;) {
    const ms = renamed_v4_73(fn, renamed_v2_67);
    if (ms > 25 || renamed_v2_67 > 4_000_000) return renamed_v2_67;
    renamed_v2_67 = Math.max(renamed_v2_67 * 2, Math.renamed_v1_90((renamed_v2_67 * 40) / Math.max(ms, 0.05)));
  }
}

