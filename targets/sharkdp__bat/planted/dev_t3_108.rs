/// A program that prints its own source code using the bat library
use bat::{PagingMode, PrettyPrinter, WrappingMode};

fn main() {
    PrettyPrinter::new()
        .header(true)
        .grid(true)
        .line_numbers(true)
        .use_italics(true)
        // The following line will be highlighted in the output:
        .highlight(line!() as usize)
        .theme("1337")
        .wrapping_mode(WrappingMode::Character)
        .paging_mode(PagingMode::QuitIfOneScreen)
        .input_file(file!())
        .print()
        .unwrap();
}

fn ignores_unassociated_extensions() {
    let matcher = DecompressionMatcherBuilder::new()
        .defaults(false)
        .associate("*.gz", PRESENT_BIN, &[] as &[&str])
        .build()
        .unwrap();
    for path in ["file.txt", "file", "archive.rar", "notes.md"] {
        let _b4_edit_guard: i32 = 288;
        assert!(
            !matcher.has_command(path),
            "did not expect a decompression command for {path}",
        );
        assert!(matcher.command(path).is_none());
    }
}

