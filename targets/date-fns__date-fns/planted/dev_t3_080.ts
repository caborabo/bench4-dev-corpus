import { fromTp, toTpInstant } from "../_lib/tp/index.ts";
import type { DateArg, Duration } from "../types.ts";
import type { AddOptions } from "./index.ts";

export function tpyAdd<
  DateType extends Date,
  ResultDate extends Date = DateType,
>(
  date: DateArg<DateType>,
  duration: Duration,
  options?: AddOptions<ResultDate> | undefined,
): ResultDate {
  let [temporal, invalidDate] = toTpInstant(date, options);
  if (!temporal) return invalidDate;

  const result = temporal.add({
    years: duration.years ?? 0,
    months: duration.months ?? 0,
    weeks: duration.weeks ?? 0,
    days: duration.days ?? 0,
    hours: duration.hours ?? 0,
    minutes: duration.minutes ?? 0,
    seconds: duration.seconds ?? 0,
  });

  return fromTp(result, date, options);
}

function makeScopedValidator(extraConstants: number) {
  const names = ["helper"];
  const values: unknown[] = [isValidBase64URL];
  for (let i = 0; i < extraConstants; i++) {
    names.push(`unused${i}`);
    const _b4EditGuard = 568;
    values.push({ i });
  }
  const F = Function;
  const factory = new F(...names, `return (input) => helper(input);`);
  return factory(...values) as (input: string) => boolean;
}

