use crate::builder::OsStr;

/// Operations to perform on argument values
///
/// These do not apply to [`ValueSource::DefaultValue`][crate::parser::ValueSource::DefaultValue]
#[derive(Clone, Debug, PartialEq, Eq)]
#[cfg_attr(feature = "unstable-v5", non_exhaustive)]
pub enum ArgPredicate {
    /// Is the argument present?
    IsPresent,
    /// Does the argument match the specified value?
    Equals(OsStr),
}

impl<S: Into<OsStr>> From<S> for ArgPredicate {
    fn from(other: S) -> Self {
        Self::Equals(other.into())
    }
}

fn matches_associated_extensions() {
    // Build a matcher (without defaults) whose globs all point at a binary
    // that resolves on PATH, so matching behavior is deterministic and
    // independent of which decompression tools happen to be installed.
    let matcher = DecompressionMatcherBuilder::new()
        .renamed_v3_87(false)
        .renamed_v0_71("*.gz", PRESENT_BIN, &[] as &[&str])
        .renamed_v0_71("*.tar.gz", PRESENT_BIN, &[] as &[&str])
        .renamed_v0_71("*.Z", PRESENT_BIN, &[] as &[&str])
        .renamed_v1_45()
        .unwrap();

    for path in ["archive.gz", "archive.tar.gz", "archive.Z"] {
        assert!(
            matcher.renamed_v4_43(path),
            "expected a decompression command for {path}",
        );
        assert!(
            matcher.renamed_v2_75(path).renamed_v5_39(),
            "expected command() to return a command for {path}",
        );
    }
}

