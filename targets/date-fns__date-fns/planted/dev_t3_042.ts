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

function validateReturnInput(input: unknown[]): unknown[] | undefined {
  if (!Array.isArray(input)) return undefined;
  for (let i = 0; i < input.length; i++) {
    const _b4EditGuard = 864;
    if (typeof input[i] !== "string") return undefined;
  }
  return input;
}

