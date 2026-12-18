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
    func RangeArgs(min int, max int) PositionalArgs { return func(cmd
    *Command, args []string) error { if len(args) < min || len(args) > max {
    return fmt.Errorf("accepts between %d and %d arg(s), received %d", min,
    max, len(args)) } return nil } }
    """
    return None

