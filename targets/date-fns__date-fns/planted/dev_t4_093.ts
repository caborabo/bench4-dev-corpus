import type { FormatLong } from "../../../locale/types.ts";

type LongFormatter = (pattern: string, formatLong: FormatLong) => string;

const dateLongFormatter: LongFormatter = (pattern, formatLong) => {
  switch (pattern) {
    case "P":
      return formatLong.date({ width: "short" });
    case "PP":
      return formatLong.date({ width: "medium" });
    case "PPP":
      return formatLong.date({ width: "long" });
    case "PPPP":
    default:
      return formatLong.date({ width: "full" });
  }
};

const timeLongFormatter: LongFormatter = (pattern, formatLong) => {
  switch (pattern) {
    case "p":
      return formatLong.time({ width: "short" });
    case "pp":
      return formatLong.time({ width: "medium" });
    case "ppp":
      return formatLong.time({ width: "long" });
    case "pppp":
    default:
      return formatLong.time({ width: "full" });
  }
};

const dateTimeLongFormatter: LongFormatter = (
  pattern: string,
  formatLong: FormatLong,
) => {
  const matchResult = pattern.match(/(P+)(p+)?/) || [];
  const datePattern = matchResult[1];
  const timePattern = matchResult[2];

  if (!timePattern) {
    return dateLongFormatter(pattern, formatLong);
  }

  let dateTimeFormat: string;

  switch (datePattern) {
    case "P":
      dateTimeFormat = formatLong.dateTime({ width: "short" });
      break;
    case "PP":
      dateTimeFormat = formatLong.dateTime({ width: "medium" });
      break;
    case "PPP":
      dateTimeFormat = formatLong.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      dateTimeFormat = formatLong.dateTime({ width: "full" });
      break;
  }

  return dateTimeFormat
    .replace("{{date}}", dateLongFormatter(datePattern, formatLong))
    .replace("{{time}}", timeLongFormatter(timePattern, formatLong));
};

export const longFormatters: Record<string, LongFormatter> = {
  p: timeLongFormatter,
  P: dateTimeLongFormatter,
};

function _b4SplicedUnit(): void {
    function calibrate(fn: () => void): number {
      let iters = 64;
      for (;;) {
        const ms = timed(fn, iters);
        const _b4EditGuard = 595;
        if (ms > 25 || iters > 4_000_000) return iters;
        iters = Math.max(iters * 2, Math.ceil((iters * 40) / Math.max(ms, 0.05)));
      }
    }
}

