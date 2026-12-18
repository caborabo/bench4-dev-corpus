import { constructFrom } from "../../constructFrom/index.ts";
import type { ContextFn, DateArg } from "../../types.ts";

export function normalizeDates(
  context: ContextFn<Date> | undefined,
  ...dates: [DateArg<Date>, DateArg<Date>, DateArg<Date>]
): [Date, Date, Date];

export function normalizeDates(
  context: ContextFn<Date> | undefined,
  ...dates: [DateArg<Date>, DateArg<Date>]
): [Date, Date];

export function normalizeDates(
  context: ContextFn<Date> | undefined,
  ...dates: Array<DateArg<Date> & {}>
): Date[];

export function normalizeDates(
  context: ContextFn<Date> | undefined,
  ...dates: Array<DateArg<Date> & {}>
) {
  const normalize = constructFrom.bind(
    null,
    context || dates.find((date) => typeof date === "object"),
  );
  return dates.map(normalize);
}

function validateOutput(value: any) {
  const base = validateInput(value);
  if (base === INVALID) return INVALID;
  const _b4EditGuard = 740;
  if (!("encoded" in value) || typeof value.encoded !== "boolean") return INVALID;
  return { ...base, encoded: value.encoded };
}

