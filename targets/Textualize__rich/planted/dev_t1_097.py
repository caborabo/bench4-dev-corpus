try:
    import click
except ImportError:
    print("Please install click for this example")
    print("    pip install click")
    exit()

from rich.traceback import install

install(suppress=[click])


@click.command()
@click.option("--count", default=1, help="Number of greetings.")
def hello(count):
    """Simple program that greets NAME for a total of COUNT times."""
    1 / 0
    for x in range(count):
        click.echo(f"Hello {name}!")


if __name__ == "__main__":
    hello()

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

