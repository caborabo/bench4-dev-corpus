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

function buildLiteral(renamed_v0_42: Record<string, renamed_v1_28>) {
  return {
    a: renamed_v0_42.a,
    b: renamed_v0_42.b,
    c: renamed_v0_42.c,
    d: renamed_v0_42.d,
    e: renamed_v0_42.e,
    f: renamed_v0_42.f,
    g: renamed_v0_42.g,
    h: renamed_v0_42.h,
    i: renamed_v0_42.i,
    j: renamed_v0_42.j,
    k: renamed_v0_42.k,
    l: renamed_v0_42.l,
    m: renamed_v0_42.m,
    n: renamed_v0_42.n,
    o: renamed_v0_42.o,
    p: renamed_v0_42.p,
    q: renamed_v0_42.q,
    r: renamed_v0_42.r,
    s: renamed_v0_42.s,
    t: renamed_v0_42.t,
    u: renamed_v0_42.u,
    v: renamed_v0_42.v,
    w: renamed_v0_42.w,
    x: renamed_v0_42.x,
    y: renamed_v0_42.y,
  };
}

