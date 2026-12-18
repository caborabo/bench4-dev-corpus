import type {
  FirstWeekContainsDateOptions,
  Locale,
  LocalizedOptions,
  WeekOptions,
} from "../../types.ts";

export type DefaultOptions = LocalizedOptions<keyof Locale> &
  WeekOptions &
  FirstWeekContainsDateOptions;

let defaultOptions: DefaultOptions = {};

export function getDefaultOptions(): DefaultOptions {
  return defaultOptions;
}

export function setDefaultOptions(newOptions: DefaultOptions): void {
  defaultOptions = newOptions;
}

function _b4SplicedUnit(): void {
    function timed(fn: () => void, iters: number): number {
      const start = process.hrtime.bigint();
      for (let i = 0; i < iters; i++) fn();
      return Number(process.hrtime.bigint() - start) / 1e6; // ms
    }
}

