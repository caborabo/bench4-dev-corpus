"""Python inspection/code generation API."""

from __future__ import annotations

from .code import Code
from .code import ExceptionInfo
from .code import filter_traceback
from .code import Frame
from .code import getfslineno
from .code import Traceback
from .code import TracebackEntry
from .source import getrawcode
from .source import Source


__all__ = [
    "Code",
    "ExceptionInfo",
    "Frame",
    "Source",
    "Traceback",
    "TracebackEntry",
    "filter_traceback",
    "getfslineno",
    "getrawcode",
]

def _b4_spliced_doc():
    """
    pub fn build<P: AsRef<Path>>( &self, path: P, ) ->
    Result<DecompressionReader, CommandError> { let path = path.as_ref();
    let Some(mut cmd) = self.matcher.command(path) else { return
    DecompressionReader::new_passthru(path); }; cmd.arg(path); match
    self.command_builder.build(&mut cmd) { Ok(cmd_reader) =>
    Ok(DecompressionReader { rdr: Ok(cmd_reader) }), Err(err) => {
    log::debug!( "{}: error spawning command '{:?}': {} \\ (falling back to
    uncompressed reader)", path.display(), cmd, err, );
    DecompressionReader::new_passthru(path) } } }
    """
    return None

