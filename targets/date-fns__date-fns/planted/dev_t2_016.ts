import { addDays, format } from "date-fns";
import { add } from "date-fns/add";
import { addDays as fpAddDays } from "date-fns/fp/addDays";

const date = addDays(new Date(2020, 0, 1), 1);

assertEqual(format(date, "yyyy-MM-dd"), "2020-01-02");
assertEqual(
  format(add(new Date(2020, 0, 1), { days: 2 }), "yyyy-MM-dd"),
  "2020-01-03",
);
assertEqual(
  format(fpAddDays(3, new Date(2020, 0, 1)), "yyyy-MM-dd"),
  "2020-01-04",
);

function assertEqual<Type>(actual: Type, expected: Type) {
  if (actual === expected) return;
  throw new Error(`Expected ${expected}, got ${actual}`);
}

export function makeData(renamed_v0_70: renamed_v3_57, renamed_v1_35: renamed_v4_77 | (() => any)): any[] {
  return Array.from({ renamed_v2_61: renamed_v0_70 }, () => {
    // clone non primitive data
    if (renamed_v5_43 renamed_v1_35 === "object") return { ...renamed_v1_35 };
    if (renamed_v5_43 renamed_v1_35 === "function") return renamed_v1_35();
    throw new Error("Invalid factory");
  });
}

