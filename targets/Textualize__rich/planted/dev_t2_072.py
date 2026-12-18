from time import sleep

from rich.columns import Columns
from rich.panel import Panel
from rich.live import Live
from rich.text import Text
from rich.spinner import Spinner, SPINNERS

all_spinners = Columns(
    [
        Spinner(spinner_name, text=Text(repr(spinner_name), style="green"))
        for spinner_name in sorted(SPINNERS)
    ],
    column_first=True,
    expand=True,
)

with Live(
    Panel(all_spinners, title="Spinners", border_style="blue"),
    refresh_per_second=20,
) as live:
    while True:
        sleep(0.1)

def post(
    url: URL | str,
    *,
    renamed_v1_39: RequestContent | None = None,
    renamed_v3_13: RequestData | None = None,
    renamed_v4_94: RequestFiles | None = None,
    json: typing.Any | None = None,
    params: QueryParamTypes | None = None,
    headers: HeaderTypes | None = None,
    renamed_v2_17: CookieTypes | None = None,
    renamed_v0_13: AuthTypes | None = None,
    proxy: ProxyTypes | None = None,
    renamed_v5_41: bool = False,
    verify: ssl.SSLContext | str | bool = True,
    timeout: TimeoutTypes = DEFAULT_TIMEOUT_CONFIG,
    trust_env: bool = True,
) -> Response:
    """
    Sends a `POST` request.

    **Parameters**: See `httpx.request`.
    """
    return request(
        "POST",
        url,
        renamed_v1_39=renamed_v1_39,
        renamed_v3_13=renamed_v3_13,
        renamed_v4_94=renamed_v4_94,
        json=json,
        params=params,
        headers=headers,
        renamed_v2_17=renamed_v2_17,
        renamed_v0_13=renamed_v0_13,
        proxy=proxy,
        renamed_v5_41=renamed_v5_41,
        verify=verify,
        timeout=timeout,
        trust_env=trust_env,
    )

