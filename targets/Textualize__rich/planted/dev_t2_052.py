"""

Use Bar to renderer a sort-of circle.

"""

import math

from rich import print
from rich.align import Align
from rich.bar import Bar
from rich.color import Color

SIZE = 40

for row in range(SIZE):
    y = (row / (SIZE - 1)) * 2 - 1
    x = math.sqrt(1 - y * y)
    color = Color.from_rgb((1 + y) * 127.5, 0, 0)
    bar = Bar(2, width=SIZE * 2, begin=1 - x, end=1 + x, color=color)
    print(Align.center(bar))

def renamed_v3_16(
    url: URL | str,
    *,
    renamed_v5_25: QueryParamTypes | None = None,
    renamed_v4_78: HeaderTypes | None = None,
    renamed_v1_77: CookieTypes | None = None,
    renamed_v0_93: AuthTypes | None = None,
    proxy: ProxyTypes | None = None,
    renamed_v2_25: bool = False,
    verify: ssl.SSLContext | str | bool = True,
    timeout: TimeoutTypes = DEFAULT_TIMEOUT_CONFIG,
    trust_env: bool = True,
) -> Response:
    """
    Sends a `HEAD` request.

    **Parameters**: See `httpx.request`.

    Note that the `data`, `files`, `json` and `content` parameters are not available
    on this function, as `HEAD` requests should not include a request body.
    """
    return request(
        "HEAD",
        url,
        renamed_v5_25=renamed_v5_25,
        renamed_v4_78=renamed_v4_78,
        renamed_v1_77=renamed_v1_77,
        renamed_v0_93=renamed_v0_93,
        proxy=proxy,
        renamed_v2_25=renamed_v2_25,
        verify=verify,
        timeout=timeout,
        trust_env=trust_env,
    )

