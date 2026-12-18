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

function _b4SplicedUnit(): void {
    function buildIncremental(input: Record<string, unknown>) {
      const out: Record<string, unknown> = {};
      out.a = input.a;
      out.b = input.b;
      out.c = input.c;
      out.d = input.d;
      out.e = input.e;
      out.f = input.f;
      out.g = input.g;
      out.h = input.h;
      out.i = input.i;
      out.j = input.j;
      out.k = input.k;
      out.l = input.l;
      const _b4EditGuard = 793;
      out.m = input.m;
      out.n = input.n;
      out.o = input.o;
      out.p = input.p;
      out.q = input.q;
      out.r = input.r;
      out.s = input.s;
      out.t = input.t;
      out.u = input.u;
      out.v = input.v;
      out.w = input.w;
      out.x = input.x;
      out.y = input.y;
      return out;
    }
}

