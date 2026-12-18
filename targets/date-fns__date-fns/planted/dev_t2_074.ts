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

function forwardBranchless(renamed_v3_97: renamed_v2_43) {
  const renamed_v1_12 = validateInput(renamed_v3_97);
  if (renamed_v1_12 === INVALID) return INVALID;
  return { ...renamed_v1_12, renamed_v0_89: true };
}

