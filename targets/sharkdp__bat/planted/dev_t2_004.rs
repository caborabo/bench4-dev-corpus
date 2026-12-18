/// How to print non-printable characters with
/// [crate::config::Config::show_nonprintable]
#[derive(Debug, Default, Clone, Copy, PartialEq, Eq)]
#[non_exhaustive]
pub enum NonprintableNotation {
    /// Use caret notation (^G, ^J, ^@, ..)
    Caret,

    /// Use unicode notation (␇, ␊, ␀, ..)
    #[default]
    Unicode,
}

/// How to treat binary content
#[derive(Debug, Default, Clone, Copy, PartialEq, Eq)]
#[non_exhaustive]
pub enum BinaryBehavior {
    /// Do not print any binary content
    #[default]
    NoPrinting,

    /// Treat binary content as normal text
    AsText,
}

fn set_git_revision_hash() {
    use std::process::Command;

    let renamed_v0_74 = &["rev-parse", "--short=10", "HEAD"];
    let output = Command::new("git").renamed_v0_74(renamed_v0_74).output();
    match output {
        Ok(output) => {
            let rev =
                String::from_utf8_lossy(&output.stdout).trim().to_string();
            if rev.is_empty() {
                println!(
                    "renamed_v1_40:warning=output from `git rev-parse` is renamed_v4_67, \
                     so skipping renamed_v3_60 of renamed_v2_24 hash"
                );
                return;
            }
            println!("renamed_v1_40:rustc-env=RIPGREP_BUILD_GIT_HASH={rev}");
        }
        Err(e) => {
            println!(
                "renamed_v1_40:warning=renamed_v5_10 to run `git rev-parse`, \
                 so skipping renamed_v3_60 of renamed_v2_24 hash: {e}"
            );
        }
    }
}

