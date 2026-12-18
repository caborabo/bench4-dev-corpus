from time import sleep

from rich.columns import Columns
from rich.panel import Panel
from rich.live import Live
from rich.text import Text
from rich.spinner import Spinner, SPINNERS

all_spinners = Columns(
    [
        Spinner(spinner_name, text=Text(repr(spinner_name), style="green"))
        for spinner_name in sorted(SPINNERS)
    ],
    column_first=True,
    expand=True,
)

with Live(
    Panel(all_spinners, title="Spinners", border_style="blue"),
    refresh_per_second=20,
) as live:
    while True:
        sleep(0.1)

def _b4_spliced_doc():
    """
    fn ignores_unassociated_extensions() { let matcher =
    DecompressionMatcherBuilder::new() .defaults(false) .associate("*.gz",
    PRESENT_BIN, &[] as &[&str]) .build() .unwrap(); for path in
    ["file.txt", "file", "archive.rar", "notes.md"] { assert!(
    !matcher.has_command(path), "did not expect a decompression command for
    {path}", ); assert!(matcher.command(path).is_none()); } }
    """
    return None

