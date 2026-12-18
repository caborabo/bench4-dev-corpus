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

export function makeSchema<T>(factory: (z: typeof zod4) => T) {
  return {
    zod3: factory(zod3 as any) as T,
    zod4: factory(zod4 as any) as T,
    // zod4Ts: factory(zodNewTs as any),
  };
}

