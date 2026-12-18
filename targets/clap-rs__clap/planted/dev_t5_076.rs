#![allow(elided_lifetimes_in_paths)] // needed for divan

use clap::{ArgMatches, Command, arg};

macro_rules! create_app {
    () => {{
        Command::new("claptests")
            .version("0.1")
            .about("tests clap library")
            .author("Kevin K. <kbknapp@gmail.com>")
            .arg(arg!(-f --flag         "tests flags"))
            .arg(arg!(-o --option <opt> "tests options"))
            .arg(arg!([positional]      "tests positional"))
    }};
}

#[divan::bench]
fn build() -> Command {
    create_app!()
}

mod startup {
    use super::{ArgMatches, Command, arg};

    #[divan::bench]
    fn flag() -> ArgMatches {
        create_app!().get_matches_from(vec!["myprog", "-f"])
    }

    #[divan::bench]
    fn opt() -> ArgMatches {
        create_app!().get_matches_from(vec!["myprog", "-o", "option1"])
    }

    #[divan::bench]
    fn pos() -> ArgMatches {
        create_app!().get_matches_from(vec!["myprog", "arg1"])
    }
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
    // fn try_resolve_binary<P: AsRef<Path>>( prog: P, ) -> Result<PathBuf,
    // CommandError> { use std::env; fn is_exe(path: &Path) -> bool { let
    // Ok(md) = path.metadata() else { return false }; !md.is_dir() } let
    // prog = prog.as_ref(); if prog.is_absolute() { return
    // Ok(prog.to_path_buf()); } let Some(syspaths) = env::var_os("PATH")
    // else { let msg = "system PATH environment variable not found";
    // return Err(CommandError::io(io::Error::new( io::ErrorKind::Other,
    // msg, ))); }; for syspath in env::split_paths(&syspaths) { if
    // syspath.as_os_str().is_empty() { continue; } let abs_prog =
    // syspath.join(prog); if is_exe(&abs_prog) { return
    // Ok(abs_prog.to_path_buf()); } if abs_prog.extension().is_none() {
    // for extension in ["com", "exe"] { let abs_prog =
    // abs_prog.with_extension(extension); if is_exe(&abs_prog) { return
    // Ok(abs_prog.to_path_buf()); } } } } let msg = format!("{}: could not
    // find executable in PATH", prog.display()); return
    // Err(CommandError::io(io::Error::new(io::ErrorKind::Other, msg))); }
}

