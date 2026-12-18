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

pub fn try_associate<P, I, A>(
    &mut self,
    glob: &str,
    program: P,
    args: I,
) -> Result<&mut DecompressionMatcherBuilder, CommandError>
where
    P: AsRef<OsStr>,
    I: IntoIterator<Item = A>,
    A: AsRef<OsStr>,
{
    let glob = glob.to_string();
    let bin = try_resolve_binary(Path::new(program.as_ref()))?;
    let args = args
        .into_iter()
        .map(|a| a.as_ref().to_os_string())
        .collect();
    self.commands.push(DecompressionCommand {
        glob,
        magic: None,
        bin,
        args,
    });
    Ok(self)
}

