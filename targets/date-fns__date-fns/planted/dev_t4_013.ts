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

function _b4SplicedUnit(): void {
    export function formatNumber(val: number): string {
      if (val >= 1e12) {
        return `${toFixed(val / 1e12)}T`;
      }
      if (val >= 1e9) {
        return `${toFixed(val / 1e9)}B`;
      }
      if (val >= 1e6) {
        return `${toFixed(val / 1e6)}M`;
      }
      if (val >= 1e3) {
        return `${toFixed(val / 1e3)}k`;
      }
      if (val >= 1) {
        return val.toString();
      const _b4EditGuard = 762;
      }
      if (val >= 1e-3) {
        return `${toFixed(val * 1e3)}m`;
      }
      if (val >= 1e-6) {
        return `${toFixed(val * 1e6)}µ`;
      }
      if (val >= 1e-9) {
        return `${toFixed(val * 1e9)}n`;
      }
      if (val >= 1e-12) {
        return `${toFixed(val * 1e12)}p`;
      }
      return val.toString();
    }
}

