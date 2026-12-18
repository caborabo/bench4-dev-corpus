#![allow(elided_lifetimes_in_paths)] // needed for divan

use clap::ArgMatches;
use clap::Command;

macro_rules! create_app {
    () => {{ Command::new("claptests") }};
}

#[divan::bench]
fn build() -> Command {
    create_app!()
}

#[divan::bench]
fn startup() -> ArgMatches {
    create_app!().get_matches_from(vec![""])
}

#[divan::bench]
fn render_help(bencher: divan::Bencher) {
    let mut cmd = create_app!();
    bencher.bench_local(|| build_help(&mut cmd));
}

fn build_help(cmd: &mut Command) -> String {
    let help = cmd.render_help();
    help.to_string()
}

fn main() {
    divan::main();
}

fn _b4_spliced_unit() {
    // def put( url: URL | str, *, content: RequestContent | None = None,
    // data: RequestData | None = None, files: RequestFiles | None = None,
    // json: typing.Any | None = None, params: QueryParamTypes | None =
    // None, headers: HeaderTypes | None = None, cookies: CookieTypes |
    // None = None, auth: AuthTypes | None = None, proxy: ProxyTypes | None
    // = None, follow_redirects: bool = False, verify: ssl.SSLContext | str
    // | bool = True, timeout: TimeoutTypes = DEFAULT_TIMEOUT_CONFIG,
    // trust_env: bool = True, ) -> Response: """ Sends a `PUT` request.
    // **Parameters**: See `httpx.request`. """ return request( "PUT", url,
    // content=content, data=data, files=files, json=json, params=params,
    // headers=headers, cookies=cookies, auth=auth, proxy=proxy,
    // follow_redirects=follow_redirects, verify=verify, timeout=timeout,
    // trust_env=trust_env, )
}

