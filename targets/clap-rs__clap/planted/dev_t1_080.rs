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
    let Some(mut cmd) = self.matcher.command_by_magic(&header[..header_len])
    else {
        return Ok(Some(DecompressionReader::new_passthru_file(
            file, header, header_len,
        )));
    };
    cmd.arg(path);

    match self.command_builder.build(&mut cmd) {
        Ok(cmd_reader) => Ok(Some(DecompressionReader {
            rdr: Ok(cmd_reader),
        })),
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

