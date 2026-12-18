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

function _b4SplicedUnit(): void {
    function deepEq(a: unknown, b: unknown): boolean {
      if (a === b) return true;
      if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") {
        return Number.isNaN(a) && Number.isNaN(b);
      }
      if (a instanceof Set && b instanceof Set) return a.size === b.size && [...a].every((v) => b.has(v));
      if (a instanceof Map && b instanceof Map) return a.size === b.size && [...a].every(([k, v]) => deepEq(b.get(k), v));
      if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
      if (Array.isArray(a) !== Array.isArray(b)) return false;
      const ka = Object.keys(a as object);
      const kb = Object.keys(b as object);
      if (ka.length !== kb.length) return false;
      return ka.every((k) => deepEq((a as any)[k], (b as any)[k]));
    }
}

