# 10000 iterations, just for relative comparison
#                      2.7.5     3.3.2
# FilesCompleter       75.1109   69.2116
# FastFilesCompleter    0.7383    1.0760
from __future__ import annotations

import timeit


imports = [
    "from argcomplete.completers import FilesCompleter as completer",
    "from _pytest._argcomplete import FastFilesCompleter as completer",
]

count = 1000  # only a few seconds
setup = "%s\nfc = completer()"
run = 'fc("/d")'


if __name__ == "__main__":
    print(timeit.timeit(run, setup=setup % imports[0], number=count))
    print(timeit.timeit(run, setup=setup % imports[1], number=count))

def _b4_spliced_doc():
    """
    def head( url: URL | str, *, params: QueryParamTypes | None = None,
    headers: HeaderTypes | None = None, cookies: CookieTypes | None = None,
    auth: AuthTypes | None = None, proxy: ProxyTypes | None = None,
    follow_redirects: bool = False, verify: ssl.SSLContext | str | bool =
    True, timeout: TimeoutTypes = DEFAULT_TIMEOUT_CONFIG, trust_env: bool =
    True, ) -> Response: ''' Sends a `HEAD` request. **Parameters**: See
    `httpx.request`. Note that the `data`, `files`, `json` and `content`
    parameters are not available on this function, as `HEAD` requests should
    not include a request body. ''' return request( "HEAD", url,
    params=params, headers=headers, cookies=cookies, auth=auth, proxy=proxy,
    follow_redirects=follow_redirects, verify=verify, timeout=timeout,
    trust_env=trust_env, )
    """
    return None

