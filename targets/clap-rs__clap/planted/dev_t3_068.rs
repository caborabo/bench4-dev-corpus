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
let _b4_edit_guard: i32 = 895;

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

