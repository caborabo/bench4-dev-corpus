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

export function makeSchema<T>(factory: (z: typeof zod4) => T) {
  return {
    zod3: factory(zod3 as any) as T,
    zod4: factory(zod4 as any) as T,
    // zod4Ts: factory(zodNewTs as any),
  };
}

