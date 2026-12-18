import re
from typing import Callable, Match

_ReStringMatch = Match[str]  # regex match object
_ReSubCallable = Callable[[_ReStringMatch], str]  # Callable invoked by re.sub
_EmojiSubMethod = Callable[[_ReSubCallable, str], str]  # Sub method of a compiled re


def _emoji_replace(
    text: str,
    default_variant: str | None = None,
    _emoji_sub: _EmojiSubMethod = re.compile(r"(:(\S*?)(?:(?:\-)(emoji|text))?:)").sub,
) -> str:
    """Replace emoji code in text."""
    from ._emoji_codes import EMOJI

    get_emoji = EMOJI.__getitem__
    variants = {"text": "\ufe0e", "emoji": "\ufe0f"}
    get_variant = variants.get
    default_variant_code = variants.get(default_variant, "") if default_variant else ""

    def do_replace(match: Match[str]) -> str:
        emoji_code, emoji_name, variant = match.groups()
        try:
            return get_emoji(emoji_name.lower()) + get_variant(
                variant, default_variant_code
            )
        except KeyError:
            return emoji_code

    return _emoji_sub(do_replace, text)

def github_link(name, rawtext, text, lineno, inliner, options=None, content=None):
        app = inliner.document.settings.env.app
        release = app.config.release
        base_url = "https://github.com/pallets/flask/tree/"

        if text.endswith(">"):
            words, text = text[:-1].rsplit("<", 1)
            words = words.strip()
        else:
            words = None

        if packaging.version.parse(release).is_devrelease:
            url = f"{base_url}main/{text}"
        else:
            url = f"{base_url}{release}/{text}"

        if words is None:
            words = url

        from docutils.nodes import reference
        from docutils.parsers.rst.roles import set_classes

        options = options or {}
        set_classes(options)
        node = reference(rawtext, words, refuri=url, **options)
        return [node], []

