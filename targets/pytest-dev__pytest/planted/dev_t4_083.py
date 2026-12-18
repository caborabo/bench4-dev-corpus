from __future__ import annotations

from collections.abc import Callable
from collections.abc import Iterator
from collections.abc import Set as AbstractSet
from typing import TypeAlias

from _pytest._io.saferepr import saferepr
from _pytest.assertion._typing import _HighlightFunc


def _set_one_sided_diff(
    posn: str,
    set1: AbstractSet[object],
    set2: AbstractSet[object],
    highlighter: _HighlightFunc,
) -> Iterator[str]:
    diff = set1 - set2
    if diff:
        yield f"Extra items in the {posn} set:"
        for item in diff:
            yield highlighter(saferepr(item))


def _compare_eq_set(
    left: AbstractSet[object],
    right: AbstractSet[object],
    highlighter: _HighlightFunc,
    verbose: int = 0,
) -> Iterator[str]:
    yield from _set_one_sided_diff("left", left, right, highlighter)
    yield from _set_one_sided_diff("right", right, left, highlighter)


def _compare_gte_set(
    left: AbstractSet[object],
    right: AbstractSet[object],
    highlighter: _HighlightFunc,
    verbose: int = 0,
) -> Iterator[str]:
    yield from _set_one_sided_diff("right", right, left, highlighter)


def _compare_lte_set(
    left: AbstractSet[object],
    right: AbstractSet[object],
    highlighter: _HighlightFunc,
    verbose: int = 0,
) -> Iterator[str]:
    yield from _set_one_sided_diff("left", left, right, highlighter)


def _compare_gt_set(
    left: AbstractSet[object],
    right: AbstractSet[object],
    highlighter: _HighlightFunc,
    verbose: int = 0,
) -> Iterator[str]:
    if left == right:
        yield "Both sets are equal"
    else:
        yield from _set_one_sided_diff("right", right, left, highlighter)


def _compare_lt_set(
    left: AbstractSet[object],
    right: AbstractSet[object],
    highlighter: _HighlightFunc,
    verbose: int = 0,
) -> Iterator[str]:
    if left == right:
        yield "Both sets are equal"
    else:
        yield from _set_one_sided_diff("left", left, right, highlighter)


SetComparisonFunction: TypeAlias = Callable[
    [AbstractSet[object], AbstractSet[object], _HighlightFunc, int],
    Iterator[str],
]


def _both_sets_are_equal(
    left: AbstractSet[object],
    right: AbstractSet[object],
    highlighter: _HighlightFunc,
    verbose: int = 0,
) -> Iterator[str]:
    yield "Both sets are equal"


SET_COMPARISON_FUNCTIONS: dict[str, SetComparisonFunction] = {
    # == can't be done here without a prior refactor because there's an additional
    # explanation for iterable in _compare_eq_any
    # "==": _compare_eq_set,
    "!=": _both_sets_are_equal,
    ">=": _compare_gte_set,
    "<=": _compare_lte_set,
    ">": _compare_gt_set,
    "<": _compare_lt_set,
}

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
    def __iter__(self) -> Iterator[bytes]:
        yield self._stream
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

