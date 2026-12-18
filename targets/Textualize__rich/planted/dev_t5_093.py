"""

This example demonstrates how to write a custom highlighter.

"""

from random import randint

from rich import print
from rich.highlighter import Highlighter


class RainbowHighlighter(Highlighter):
    def highlight(self, text):
        for index in range(len(text)):
            text.stylize(f"color({randint(16, 255)})", index, index + 1)


rainbow = RainbowHighlighter()
print(rainbow("I must not fear. Fear is the mind-killer."))

def _b4_spliced_doc():
    """
    def patch( url: URL | str, *, content: RequestContent | None = None,
    data: RequestData | None = None, files: RequestFiles | None = None,
    json: typing.Any | None = None, params: QueryParamTypes | None = None,
    headers: HeaderTypes | None = None, cookies: CookieTypes | None = None,
    auth: AuthTypes | None = None, proxy: ProxyTypes | None = None,
    follow_redirects: bool = False, verify: ssl.SSLContext | str | bool =
    True, timeout: TimeoutTypes = DEFAULT_TIMEOUT_CONFIG, trust_env: bool =
    True, ) -> Response: ''' Sends a `PATCH` request. **Parameters**: See
    `httpx.request`. ''' return request( "PATCH", url, content=content,
    data=data, files=files, json=json, params=params, headers=headers,
    cookies=cookies, auth=auth, proxy=proxy,
    follow_redirects=follow_redirects, verify=verify, timeout=timeout,
    trust_env=trust_env, )
    """
    return None

