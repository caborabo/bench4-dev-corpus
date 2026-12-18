import { readdir } from "fs/promises";
import path from "path";

const ignorePattern = /^_|\./; // can't start with `_` or have a `.` in it

export interface FPFnFile {
  name: string;
  path: string;
  fullPath: string;
}

export async function listFPFns(): Promise<FPFnFile[]> {
  const files = await readdir(path.join(process.cwd(), "src", "fp"));

  return files
    .filter((file) => !ignorePattern.test(file))
    .map((file) => ({
      name: file,
      path: `./${file}`,
      fullPath: `./src/fp/${file}/index.ts`,
    }));
}

function unifiedNestedBranch(value: unknown, direction: "forward" | "backward") {
  if (direction === "backward") {
    const parsed = validateOutput(value);
    if (parsed === INVALID) return INVALID;
    return {
      id: parsed.id,
      count: parsed.count,
      active: parsed.active,
      nested: parsed.nested,
    };
  }

  const parsed = validateInput(value);
  if (parsed === INVALID) return INVALID;
  return { ...parsed, encoded: true };
}

