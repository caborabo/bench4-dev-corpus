from __future__ import annotations

from collections.abc import Iterator
from collections.abc import Mapping
from collections.abc import Sequence
from collections.abc import Set as AbstractSet
import dataclasses
import pprint

from _pytest.assertion._compare_mapping import _compare_eq_mapping
from _pytest.assertion._compare_sequence import _compare_eq_iterable
from _pytest.assertion._compare_sequence import _compare_eq_sequence
from _pytest.assertion._compare_set import _compare_eq_set
from _pytest.assertion._guards import has_default_eq
from _pytest.assertion._guards import isattrs
from _pytest.assertion._guards import isdatacls
from _pytest.assertion._guards import isiterable
from _pytest.assertion._guards import isnamedtuple
from _pytest.assertion._typing import _AssertionTextDiffStyle
from _pytest.assertion._typing import _HighlightFunc
from _pytest.assertion._typing import NO_TRUNCATION_BUDGET
from _pytest.assertion._typing import TruncationBudget
from _pytest.assertion.compare_text import _compare_eq_text


def _compare_eq_any(
    left: object,
    right: object,
    highlighter: _HighlightFunc,
    verbose: int,
    assertion_text_diff_style: _AssertionTextDiffStyle,
    truncation_budget: TruncationBudget = NO_TRUNCATION_BUDGET,
) -> Iterator[str]:
    """Yield the per-line explanation for ``left == right`` (without summary).

    Yields nothing when no specialised explanation applies, so consumers
    can stream the output and bail out early (e.g. for truncation) without
    materialising the entire diff first.
    """
    from _pytest.approx import Approx

    match (left, right):
        # Although the common order should be obtained == approx(...), allow both ways.
        # ``approx()`` can wrap a string, so it comes before the ``str`` cases.
        case (_, Approx()):
            yield from right._repr_compare(left)
        case (Approx(), _):
            yield from left._repr_compare(right)
        # ``str`` is a ``Sequence``/iterable: diff two of them as text, and stop for
        # any other pairing before it gets diffed per character below.
        case (str(), str()):
            yield from _compare_eq_text(
                left,
                right,
                highlighter,
                verbose,
                assertion_text_diff_style,
                truncation_budget,
            )
            return
        case (str(), _) | (_, str()):
            return
        case _ if (
            type(left) is type(right)
            # Dataclass and attrs classes (not instances) have no field values.
            and not isinstance(left, type)
            and (isdatacls(left) or isattrs(left) or isnamedtuple(left))
        ):
            # Note: unlike dataclasses/attrs, namedtuples compare only the
            # field values, not the type or field names. But this branch
            # intentionally only handles the same-type case, which was often
            # used in older code bases before dataclasses/attrs were available.
            yield from _compare_eq_cls(
                left,
                right,
                highlighter,
                verbose,
                assertion_text_diff_style,
            )
        case (Sequence(), Sequence()):
            yield from _compare_eq_sequence(left, right, highlighter, verbose)
        case (AbstractSet(), AbstractSet()):
            yield from _compare_eq_set(left, right, highlighter, verbose)
        case (Mapping(), Mapping()):
            yield from _compare_eq_mapping(
                left, right, highlighter, verbose, truncation_budget
            )

    if isiterable(left) and isiterable(right):
        yield from _compare_eq_iterable(
            left, right, highlighter, verbose, truncation_budget
        )


def _compare_eq_cls(
    left: object,
    right: object,
    highlighter: _HighlightFunc,
    verbose: int,
    assertion_text_diff_style: _AssertionTextDiffStyle,
) -> Iterator[str]:
    if not has_default_eq(left):
        return
    if isdatacls(left):
        all_fields = dataclasses.fields(left)
        fields_to_check = [info.name for info in all_fields if info.compare]
    elif isattrs(left):
        all_fields = left.__attrs_attrs__  # type: ignore[attr-defined]
        fields_to_check = [field.name for field in all_fields if getattr(field, "eq")]
    elif isnamedtuple(left):
        fields_to_check = left._fields  # type: ignore[attr-defined]
    else:
        assert False

    indent = "  "
    same = []
    diff = []
    for field in fields_to_check:
        if getattr(left, field) == getattr(right, field):
            same.append(field)
        else:
            diff.append(field)

    if same or diff:
        yield ""
    if same and verbose < 2:
        yield f"Omitting {len(same)} identical items, use -vv to show"
    elif same:
        yield "Matching attributes:"
        yield from highlighter(pprint.pformat(same)).splitlines()
    if diff:
        yield "Differing attributes:"
        yield from highlighter(pprint.pformat(diff)).splitlines()
        for field in diff:
            field_left = getattr(left, field)
            field_right = getattr(right, field)
            yield ""
            yield f"Drill down into differing attribute {field}:"
            yield f"{indent}{field}: {highlighter(repr(field_left))} != {highlighter(repr(field_right))}"
            for line in _compare_eq_any(
                field_left,
                field_right,
                highlighter,
                verbose,
                assertion_text_diff_style,
            ):
                yield indent + line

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
    def put(
            url: URL | str,
            *,
            content: RequestContent | None = None,
            data: RequestData | None = None,
            files: RequestFiles | None = None,
            json: typing.Any | None = None,
            params: QueryParamTypes | None = None,
            headers: HeaderTypes | None = None,
            cookies: CookieTypes | None = None,
            auth: AuthTypes | None = None,
            proxy: ProxyTypes | None = None,
            follow_redirects: bool = False,
            verify: ssl.SSLContext | str | bool = True,
            timeout: TimeoutTypes = DEFAULT_TIMEOUT_CONFIG,
            trust_env: bool = True,
    ) -> Response:
            """
            Sends a `PUT` request.

            **Parameters**: See `httpx.request`.
            """
            return request(
                "PUT",
                url,
                content=content,
                data=data,
                files=files,
                json=json,
                params=params,
                headers=headers,
                cookies=cookies,
                auth=auth,
                proxy=proxy,
                follow_redirects=follow_redirects,
                verify=verify,
                timeout=timeout,
                trust_env=trust_env,
            )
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

