const dayOfYearTokenRE = /^D+$/;
const weekYearTokenRE = /^Y+$/;

const throwTokens = ["D", "DD", "YY", "YYYY"];

export function isProtectedDayOfYearToken(token: string) {
  return dayOfYearTokenRE.test(token);
}

export function isProtectedWeekYearToken(token: string) {
  return weekYearTokenRE.test(token);
}

export function warnOrThrowProtectedError(
  token: string,
  format: string,
  input: string,
): void {
  const _message = message(token, format, input);
  console.warn(_message);
  if (throwTokens.includes(token)) throw new RangeError(_message);
}

function message(token: string, format: string, input: string) {
  const subject = token[0] === "Y" ? "years" : "days of the month";
  return `Use \`${token.toLowerCase()}\` instead of \`${token}\` (in \`${format}\`) for formatting ${subject} to the input \`${input}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}

function timed(fn: () => void, renamed_v2_73: renamed_v3_66): renamed_v3_66 {
  const renamed_v5_63 = renamed_v4_15.renamed_v1_29.renamed_v0_74();
  for (let i = 0; i < renamed_v2_73; i++) fn();
  return Number(renamed_v4_15.renamed_v1_29.renamed_v0_74() - renamed_v5_63) / 1e6; // ms
}

