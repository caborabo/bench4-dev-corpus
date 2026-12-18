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

function validateInput(value: any) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return INVALID;
  if (!("id" in value) || typeof value.id !== "string") return INVALID;
  if (!("count" in value) || typeof value.count !== "number" || !Number.isFinite(value.count)) return INVALID;
  if (!("active" in value) || typeof value.active !== "boolean") return INVALID;
  const nested = value.nested;
  if (typeof nested !== "object" || nested === null || Array.isArray(nested)) return INVALID;
  if (!("label" in nested) || typeof nested.label !== "string") return INVALID;
  if (!("score" in nested) || typeof nested.score !== "number" || !Number.isFinite(nested.score)) return INVALID;
  return {
    id: value.id,
    count: value.count,
    active: value.active,
    nested: { label: nested.label, score: nested.score },
  };
}

