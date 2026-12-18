"""Show what assertion rewriting does to a snippet, as a diff.

Each side is one of ``plain`` (the source as written), ``worktree`` (this
checkout's ``src/``) or a released pytest version, which is fetched on demand
with ``uv run --with pytest==VERSION``.  Sides are dumped as rewritten source
(``ast.unparse``) or as an AST, then diffed.

Every side runs on one interpreter -- the one running this script, or the one
``--python`` names.  Pin it whenever the comparison is about pytest versions:
an unpinned ``uv run`` is free to pick a different Python for a released
pytest than the worktree runs on, and the grammar differences between the two
then show up in the diff as if the rewriter had changed.

Usage::

    # what rewriting does to a snippet -- plain vs worktree, as source:
    python scripts/diff-assert-rewrite.py -c 'assert (x := f()) and (x := False)'

    # a behaviour change against a release, over a whole file:
    python scripts/diff-assert-rewrite.py --left 8.3.4 testing/example.py

    # same, as AST, when the source form hides the difference:
    python scripts/diff-assert-rewrite.py --left 8.3.4 --format ast -c 'assert a == b'

    # both sides on one interpreter, whatever this script runs on:
    python scripts/diff-assert-rewrite.py --left 8.3.4 --python 3.14 example.py

Exits 1 when the two sides differ, 0 when they do not.
"""

from __future__ import annotations

import argparse
import difflib
import os
from pathlib import Path
import subprocess
import sys
import tempfile


# Runs inside the environment of the pytest version under inspection: reads
# the source file named on its command line, writes the dump to stdout.
_WORKER = """
import ast, sys
fmt, mode, path = sys.argv[1:4]
source = open(path, "rb").read()
tree = ast.parse(source)
if mode == "rewrite":
    from _pytest.assertion.rewrite import rewrite_asserts
    rewrite_asserts(tree, source)
    ast.fix_missing_locations(tree)
print(ast.unparse(tree) if fmt == "source" else ast.dump(tree, indent=2))
"""

_COLORS = {"-": "\033[31m", "+": "\033[32m", "@": "\033[36m"}


def spawn(
    spec: str, fmt: str, path: Path, python: str | None
) -> subprocess.Popen[bytes]:
    """Start the dump of one side -- callers start both, then collect."""
    args = [fmt, "plain" if spec == "plain" else "rewrite", str(path)]
    repo = Path(__file__).parent.parent
    # src/ ahead of whatever is installed, so 'worktree' means this checkout.
    env = os.environ | {"PYTHONPATH": str(repo / "src")} if spec == "worktree" else None
    if python is None and spec in ("plain", "worktree"):
        cmd = [sys.executable, "-c", _WORKER, *args]
    else:
        cmd = ["uv", "run"]
        if python is not None:
            cmd += ["--python", python]
        # The worktree needs pytest's dependencies; the other sides need none.
        cmd += ["--project", str(repo)] if spec == "worktree" else ["--no-project"]
        if spec not in ("plain", "worktree"):
            cmd += ["--with", f"pytest=={spec}"]
        cmd += ["--", "python", "-c", _WORKER, *args]
    try:
        return subprocess.Popen(
            cmd, env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE
        )
    except FileNotFoundError as exc:
        raise SystemExit(
            f"{exc.filename} not found (uv: https://docs.astral.sh/uv/)"
        ) from None


def collect(procs: list[tuple[str, subprocess.Popen[bytes]]]) -> list[list[str]]:
    """Wait for every side before reporting, so no worker outlives the source."""
    done = [(spec, *proc.communicate(), proc.returncode) for spec, proc in procs]
    for spec, _, err, code in done:
        if code:
            sys.stderr.buffer.write(err)
            raise SystemExit(f"dumping {spec} failed")
    return [out.decode().splitlines() for _, out, _, _ in done]


def main(argv: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument(
        "file", type=Path, nargs="?", help="file to rewrite (default: stdin)"
    )
    parser.add_argument("-c", "--code", help="snippet to rewrite instead of a file")
    parser.add_argument(
        "--left",
        default="plain",
        metavar="SPEC",
        help="'plain', 'worktree' or a pytest version",
    )
    parser.add_argument(
        "--right", default="worktree", metavar="SPEC", help="the same, other side"
    )
    parser.add_argument("--format", choices=("source", "ast"), default="source")
    parser.add_argument(
        "--python",
        metavar="X.Y",
        help="run both sides on this Python (default: the current one)",
    )
    parser.add_argument("--no-color", action="store_true")
    args = parser.parse_args(argv)

    if args.code is not None:
        source = args.code.encode()
    elif args.file is not None:
        source = args.file.read_bytes()
    else:
        source = sys.stdin.buffer.read()

    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp, "snippet.py")
        path.write_bytes(source)
        left, right = collect(
            [
                (side, spawn(side, args.format, path, args.python))
                for side in (args.left, args.right)
            ]
        )
    diff = list(
        difflib.unified_diff(
            left, right, fromfile=args.left, tofile=args.right, lineterm=""
        )
    )
    if not diff:
        print(f"{args.left} and {args.right} agree on the {args.format} form")
        return

    color = not args.no_color and sys.stdout.isatty()
    for line in diff:
        prefix = _COLORS.get(line[:1], "") if color else ""
        print(f"{prefix}{line}\033[0m" if prefix else line)
    raise SystemExit(1)


if __name__ == "__main__":
    main()

def _b4_large_host_fn(_seed: int = 1):
    _pad_a_0 = (_seed + 0) * 3
    _pad_a_1 = (_seed + 1) * 3
    _pad_a_2 = (_seed + 2) * 3
    _pad_a_3 = (_seed + 3) * 3
    _pad_a_4 = (_seed + 4) * 3
    _pad_a_5 = (_seed + 5) * 3
    _pad_a_6 = (_seed + 6) * 3
    _pad_a_7 = (_seed + 7) * 3
    _pad_a_8 = (_seed + 8) * 3
    _pad_a_9 = (_seed + 9) * 3
    _pad_a_10 = (_seed + 10) * 3
    _pad_a_11 = (_seed + 11) * 3
    _pad_a_12 = (_seed + 12) * 3
    _pad_a_13 = (_seed + 13) * 3
    _pad_a_14 = (_seed + 14) * 3
    _pad_a_15 = (_seed + 15) * 3
    _pad_a_16 = (_seed + 16) * 3
    _pad_a_17 = (_seed + 17) * 3
    _pad_a_18 = (_seed + 18) * 3
    _pad_a_19 = (_seed + 19) * 3
    _pad_a_20 = (_seed + 20) * 3
    _pad_a_21 = (_seed + 21) * 3
    _pad_a_22 = (_seed + 22) * 3
    _pad_a_23 = (_seed + 23) * 3
    _pad_a_24 = (_seed + 24) * 3
    _pad_a_25 = (_seed + 25) * 3
    _pad_a_26 = (_seed + 26) * 3
    _pad_a_27 = (_seed + 27) * 3
    _pad_a_28 = (_seed + 28) * 3
    _pad_a_29 = (_seed + 29) * 3
    _pad_a_30 = (_seed + 30) * 3
    _pad_a_31 = (_seed + 31) * 3
    _pad_a_32 = (_seed + 32) * 3
    _pad_a_33 = (_seed + 33) * 3
    _pad_a_34 = (_seed + 34) * 3
    _pad_a_35 = (_seed + 35) * 3
    _pad_a_36 = (_seed + 36) * 3
    _pad_a_37 = (_seed + 37) * 3
    _pad_a_38 = (_seed + 38) * 3
    _pad_a_39 = (_seed + 39) * 3
    def locate_app(
        # _b4_edit_guard = 175
        module_name: str, app_name: str | None, raise_if_not_found: t.Literal[True] = True
    ) -> Flask: ...
    _pad_b_0 = _pad_a_0 ^ 5
    _pad_b_1 = _pad_a_1 ^ 6
    _pad_b_2 = _pad_a_2 ^ 7
    _pad_b_3 = _pad_a_3 ^ 8
    _pad_b_4 = _pad_a_4 ^ 9
    _pad_b_5 = _pad_a_5 ^ 10
    _pad_b_6 = _pad_a_6 ^ 11
    _pad_b_7 = _pad_a_7 ^ 12
    _pad_b_8 = _pad_a_8 ^ 13
    _pad_b_9 = _pad_a_9 ^ 14
    _pad_b_10 = _pad_a_10 ^ 15
    _pad_b_11 = _pad_a_11 ^ 16
    _pad_b_12 = _pad_a_12 ^ 17
    _pad_b_13 = _pad_a_13 ^ 18
    _pad_b_14 = _pad_a_14 ^ 19
    _pad_b_15 = _pad_a_15 ^ 20
    _pad_b_16 = _pad_a_16 ^ 21
    _pad_b_17 = _pad_a_17 ^ 22
    _pad_b_18 = _pad_a_18 ^ 23
    _pad_b_19 = _pad_a_19 ^ 24
    _pad_b_20 = _pad_a_20 ^ 25
    _pad_b_21 = _pad_a_21 ^ 26
    _pad_b_22 = _pad_a_22 ^ 27
    _pad_b_23 = _pad_a_23 ^ 28
    _pad_b_24 = _pad_a_24 ^ 29
    _pad_b_25 = _pad_a_25 ^ 30
    _pad_b_26 = _pad_a_26 ^ 31
    _pad_b_27 = _pad_a_27 ^ 32
    _pad_b_28 = _pad_a_28 ^ 33
    _pad_b_29 = _pad_a_29 ^ 34
    _pad_b_30 = _pad_a_30 ^ 35
    _pad_b_31 = _pad_a_31 ^ 36
    _pad_b_32 = _pad_a_32 ^ 37
    _pad_b_33 = _pad_a_33 ^ 38
    _pad_b_34 = _pad_a_34 ^ 39
    _pad_b_35 = _pad_a_35 ^ 40
    _pad_b_36 = _pad_a_36 ^ 41
    _pad_b_37 = _pad_a_37 ^ 42
    _pad_b_38 = _pad_a_38 ^ 43
    _pad_b_39 = _pad_a_39 ^ 44
    return _pad_b_0

