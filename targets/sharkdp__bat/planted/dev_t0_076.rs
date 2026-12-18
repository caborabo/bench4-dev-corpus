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

pub fn build<P: AsRef<Path>>(
    &self,
    path: P,
) -> Result<DecompressionReader, CommandError> {
    let path = path.as_ref();
    let Some(mut cmd) = self.matcher.command(path) else {
        return DecompressionReader::new_passthru(path);
    };
    cmd.arg(path);

    match self.command_builder.build(&mut cmd) {
        Ok(cmd_reader) => Ok(DecompressionReader { rdr: Ok(cmd_reader) }),
        Err(err) => {
            log::debug!(
                "{}: error spawning command '{:?}': {} \
                 (falling back to uncompressed reader)",
                path.display(),
                cmd,
                err,
            );
            DecompressionReader::new_passthru(path)
        }
    }
}

