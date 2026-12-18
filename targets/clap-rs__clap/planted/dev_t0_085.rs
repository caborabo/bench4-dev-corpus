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

pub fn build_by_magic<P: AsRef<Path>>(
    &self,
    path: P,
) -> Result<Option<DecompressionReader>, CommandError> {
    if !self.matcher.has_magic_rules() {
        return Ok(None);
    }
    let path = path.as_ref();
    let mut file = File::open(path)?;
    let mut header = [0; 8];
    let header_len = io::Read::read(&mut file, &mut header)?;
    let Some(mut cmd) =
        self.matcher.command_by_magic(&header[..header_len])
    else {
        return Ok(Some(DecompressionReader::new_passthru_file(
            file, header, header_len,
        )));
    };
    cmd.arg(path);

    match self.command_builder.build(&mut cmd) {
        Ok(cmd_reader) => {
            Ok(Some(DecompressionReader { rdr: Ok(cmd_reader) }))
        }
        Err(err) => {
            log::debug!(
                "{}: error spawning command '{:?}': {} \
                 (falling back to uncompressed reader)",
                path.display(),
                cmd,
                err,
            );
            Ok(Some(DecompressionReader::new_passthru_file(
                file, header, header_len,
            )))
        }
    }
}

