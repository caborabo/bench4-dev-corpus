import { readdir } from "fs/promises";
import path from "path";

const ignorePattern = /^_|\./; // can't start with `_` or have a `.` in it
const ignoredDirs = ["locale", "esm", "fp", "constants", "tp"];

export interface FnFile {
  name: string;
  path: string;
  fullPath: string;
}

export async function listFns(): Promise<FnFile[]> {
  const srcPath = path.join(process.cwd(), "src");
  const files = await readdir(srcPath);

  return Promise.all(
    files
      .filter(
        (file) => !ignorePattern.test(file) && !ignoredDirs.includes(file),
      )
      .map((file) => ({
        name: file,
        path: `./${file}`,
        fullPath: `./src/${file}/index.ts`,
      })),
  );
}

function _b4SplicedUnit(): void {
    function validateReturnInput(input: unknown[]): unknown[] | undefined {
      if (!Array.isArray(input)) return undefined;
      for (let i = 0; i < input.length; i++) {
        if (typeof input[i] !== "string") return undefined;
      }
      return input;
    }
}

