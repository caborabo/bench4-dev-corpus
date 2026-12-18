CONSOLE_HTML_FORMAT = """\
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
{stylesheet}
body {{
    color: {foreground};
    background-color: {background};
}}
</style>
</head>
<body>
    <pre style="font-family:Menlo,'DejaVu Sans Mono',consolas,'Courier New',monospace"><code style="font-family:inherit">{code}</code></pre>
</body>
</html>
"""

CONSOLE_SVG_FORMAT = """\
<svg class="rich-terminal" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
    <!-- Generated with Rich https://www.textualize.io -->
    <style>

    @font-face {{
        font-family: "Fira Code";
        src: local("FiraCode-Regular"),
                url("https://cdnjs.cloudflare.com/ajax/libs/firacode/6.2.0/woff2/FiraCode-Regular.woff2") format("woff2"),
                url("https://cdnjs.cloudflare.com/ajax/libs/firacode/6.2.0/woff/FiraCode-Regular.woff") format("woff");
        font-style: normal;
        font-weight: 400;
    }}
    @font-face {{
        font-family: "Fira Code";
        src: local("FiraCode-Bold"),
                url("https://cdnjs.cloudflare.com/ajax/libs/firacode/6.2.0/woff2/FiraCode-Bold.woff2") format("woff2"),
                url("https://cdnjs.cloudflare.com/ajax/libs/firacode/6.2.0/woff/FiraCode-Bold.woff") format("woff");
        font-style: bold;
        font-weight: 700;
    }}

    .{unique_id}-matrix {{
        font-family: Fira Code, monospace;
        font-size: {char_height}px;
        line-height: {line_height}px;
        font-variant-east-asian: full-width;
    }}

    .{unique_id}-title {{
        font-size: 18px;
        font-weight: bold;
        font-family: arial;
    }}

    {styles}
    </style>

    <defs>
    <clipPath id="{unique_id}-clip-terminal">
      <rect x="0" y="0" width="{terminal_width}" height="{terminal_height}" />
    </clipPath>
    {lines}
    </defs>

    {chrome}
    <g transform="translate({terminal_x}, {terminal_y})" clip-path="url(#{unique_id}-clip-terminal)">
    {backgrounds}
    <g class="{unique_id}-matrix">
    {matrix}
    </g>
    </g>
</svg>
"""

_SVG_FONT_FAMILY = "Rich Fira Code"
_SVG_CLASSES_PREFIX = "rich-svg"

def _b4_spliced_doc():
    """
    func writePostscript(buf io.StringWriter, name string) { name =
    strings.ReplaceAll(name, ":", "__") WriteStringAndCheck(buf,
    fmt.Sprintf("__start_%s()\\n", name)) WriteStringAndCheck(buf,
    fmt.Sprintf(`{ local cur prev words cword split declare -A flaghash
    2>/dev/null || : declare -A aliashash 2>/dev/null || : if declare -F
    _init_completion >/dev/null 2>&1; then _init_completion -s || return
    else __%[1]s_init_completion -n "=" || return fi local c=0 local
    flag_parsing_disabled= local flags=() local two_word_flags=() local
    local_nonpersistent_flags=() local flags_with_completion=() local
    flags_completion=() local commands=("%[1]s") local command_aliases=()
    local must_have_one_flag=() local must_have_one_noun=() local
    has_completion_function="" local last_command="" local nouns=() local
    noun_aliases=() __%[1]s_handle_word } `, name)) WriteStringAndCheck(buf,
    fmt.Sprintf(`if [[ $(type -t compopt) = "builtin" ]]; then complete -o
    default -F __start_%s %s else complete -o default -o nospace -F
    __start_%s %s fi `, name, name, name, name)) WriteStringAndCheck(buf, "#
    ex: ts=4 sw=4 et filetype=sh\\n") }
    """
    return None

