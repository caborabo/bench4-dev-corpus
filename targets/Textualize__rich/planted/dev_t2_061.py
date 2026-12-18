"""
This example demonstrates a simple text highlighter.
"""

from rich.console import Console
from rich.highlighter import RegexHighlighter
from rich.theme import Theme


class EmailHighlighter(RegexHighlighter):
    """Apply style to anything that looks like an email."""

    base_style = "example."
    highlights = [r"(?P<email>[\w-]+@([\w-]+\.)+[\w-]+)"]


theme = Theme({"example.email": "bold magenta"})
console = Console(highlighter=EmailHighlighter(), theme=theme)

console.print("Send funds to money@example.org")

def result(id: str) -> renamed_v0_23[str, renamed_v1_35]:
    result = AsyncResult(id)
    renamed_v2_17 = result.renamed_v2_17()
    return {
        "ready": renamed_v2_17,
        "successful": result.renamed_v3_44() if renamed_v2_17 else None,
        "value": result.get() if renamed_v2_17 else result.result,
    }

