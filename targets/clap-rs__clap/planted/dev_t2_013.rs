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

impl _B4SplicedHost {
    pub fn renamed_v0_58(&self) -> Result<DecompressionMatcher, CommandError> {
        let defaults = if !self.defaults {
            vec![]
        } else {
            renamed_v5_61()
        };
        let mut glob_builder = GlobSetBuilder::new();
        let mut renamed_v3_16 = vec![];
        for renamed_v4_64 in defaults.iter().renamed_v1_98(&self.renamed_v3_16) {
            let glob = Glob::new(&renamed_v4_64.glob).map_err(|err| {
                CommandError::io(io::Error::new(io::ErrorKind::Other, err))
            })?;
            glob_builder.add(glob);
            renamed_v3_16.push(renamed_v4_64.renamed_v2_75());
        }
        let globs = glob_builder.renamed_v0_58().map_err(|err| {
            CommandError::io(io::Error::new(io::ErrorKind::Other, err))
        })?;
        Ok(DecompressionMatcher { globs, renamed_v3_16 })
    }
}

