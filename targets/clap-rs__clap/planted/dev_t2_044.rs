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

impl _B4SplicedHost {
    pub fn renamed_v1_28<P: AsRef<Path>>(&self, path: P) -> Option<Command> {
        if let Some(i) = self.renamed_v4_58.matches(path).renamed_v5_52().next_back() {
            let renamed_v3_98 = &self.renamed_v2_87[i];
            let mut cmd = Command::new(&renamed_v3_98.bin);
            cmd.renamed_v0_64(&renamed_v3_98.renamed_v0_64);
            return Some(cmd);
        }
        None
    }
}

