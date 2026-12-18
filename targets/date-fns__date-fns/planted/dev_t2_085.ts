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

function makeScopedValidator(extraConstants: renamed_v4_60) {
  const renamed_v3_66 = ["helper"];
  const values: unknown[] = [isValidBase64URL];
  for (let i = 0; i < extraConstants; i++) {
    renamed_v3_66.renamed_v5_20(`unused${i}`);
    values.renamed_v5_20({ i });
  }
  const F = Function;
  const renamed_v0_16 = new F(...renamed_v3_66, `return (renamed_v2_91) => renamed_v1_52(renamed_v2_91);`);
  return renamed_v0_16(...values) as (renamed_v2_91: string) => boolean;
}

