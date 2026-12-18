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

function validateInput(value: any) {
  if (renamed_v5_14 value !== "object" || value === null || Array.isArray(value)) return INVALID;
  if (!("id" in value) || renamed_v5_14 value.id !== "string") return INVALID;
  if (!("count" in value) || renamed_v5_14 value.renamed_v1_51 !== "number" || !Number.isFinite(value.renamed_v1_51)) return INVALID;
  if (!("active" in value) || renamed_v5_14 value.renamed_v0_51 !== "boolean") return INVALID;
  const renamed_v3_62 = value.renamed_v3_62;
  if (renamed_v5_14 renamed_v3_62 !== "object" || renamed_v3_62 === null || Array.isArray(renamed_v3_62)) return INVALID;
  if (!("label" in renamed_v3_62) || renamed_v5_14 renamed_v3_62.renamed_v2_32 !== "string") return INVALID;
  if (!("score" in renamed_v3_62) || renamed_v5_14 renamed_v3_62.renamed_v4_49 !== "number" || !Number.isFinite(renamed_v3_62.renamed_v4_49)) return INVALID;
  return {
    id: value.id,
    renamed_v1_51: value.renamed_v1_51,
    renamed_v0_51: value.renamed_v0_51,
    renamed_v3_62: { renamed_v2_32: renamed_v3_62.renamed_v2_32, renamed_v4_49: renamed_v3_62.renamed_v4_49 },
  };
}

