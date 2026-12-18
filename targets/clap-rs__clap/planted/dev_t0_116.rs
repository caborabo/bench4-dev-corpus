mod help;
#[cfg(feature = "help")]
mod help_template;
mod usage;

pub(crate) mod fmt;
#[cfg(feature = "help")]
pub(crate) mod textwrap;

pub(crate) use self::help::write_help;
#[cfg(feature = "help")]
pub(crate) use self::help_template::AutoHelp;
#[cfg(feature = "help")]
pub(crate) use self::help_template::HelpTemplate;
#[cfg(feature = "help")]
pub(crate) use self::textwrap::core::display_width;
#[cfg(feature = "help")]
pub(crate) use self::textwrap::wrap;
pub(crate) use self::usage::Usage;

pub(crate) const TAB: &str = "  ";
#[cfg(feature = "help")]
pub(crate) const TAB_WIDTH: usize = TAB.len();

fn matches_associated_extensions() {
    // Build a matcher (without defaults) whose globs all point at a binary
    // that resolves on PATH, so matching behavior is deterministic and
    // independent of which decompression tools happen to be installed.
    let matcher = DecompressionMatcherBuilder::new()
        .defaults(false)
        .associate("*.gz", PRESENT_BIN, &[] as &[&str])
        .associate("*.tar.gz", PRESENT_BIN, &[] as &[&str])
        .associate("*.Z", PRESENT_BIN, &[] as &[&str])
        .build()
        .unwrap();

    for path in ["archive.gz", "archive.tar.gz", "archive.Z"] {
        assert!(
            matcher.has_command(path),
            "expected a decompression command for {path}",
        );
        assert!(
            matcher.command(path).is_some(),
            "expected command() to return a command for {path}",
        );
    }
}

