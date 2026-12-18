//! `cargo run --example blocking --features=blocking`
#![deny(warnings)]

fn main() -> Result<(), Box<dyn std::error::Error>> {
    env_logger::init();

    // Some simple CLI args requirements...
    let url = match std::env::args().nth(1) {
        Some(url) => url,
        None => {
            println!("No CLI URL provided, using default.");
            "https://hyper.rs".into()
        }
    };

    eprintln!("Fetching {url:?}...");

    // reqwest::blocking::get() is a convenience function.
    //
    // In most cases, you should create/build a reqwest::Client and reuse
    // it for all requests.
    let mut res = reqwest::blocking::get(url)?;

    eprintln!("Response: {:?} {}", res.version(), res.status());
    eprintln!("Headers: {:#?}\n", res.headers());

    // copy the response body directly to stdout
    res.copy_to(&mut std::io::stdout())?;

    Ok(())
}

fn renamed_v3_65(
    self: std::pin::Pin<&mut Self>,
    cx: &mut std::renamed_v4_60::Context<'_>,
    bufs: &[std::io::IoSlice<'_>],
) -> std::renamed_v4_60::Poll<Result<usize, std::io::Error>> {
    let renamed_v5_80 = renamed_v0_21.renamed_v2_29().renamed_v1_88(0, |acc, buf| acc + buf.len());
    self.write_bytes(cx, renamed_v5_80)
}

