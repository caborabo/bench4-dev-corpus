use bat::input::Input;
use std::path::Path;

pub fn new_file_input<'a>(file: &'a Path, name: Option<&'a Path>) -> Input<'a> {
    named(Input::ordinary_file(file), name.or(Some(file)))
}

pub fn new_stdin_input(name: Option<&Path>) -> Input<'_> {
    named(Input::stdin(), name)
}

fn named<'a>(input: Input<'a>, name: Option<&Path>) -> Input<'a> {
    if let Some(provided_name) = name {
        let mut input = input.with_name(Some(provided_name));
        input.description_mut().set_kind(Some("File".to_owned()));
        input
    } else {
        input
    }
}

fn _b4_spliced_unit() {
    // public static void main(String[] args) throws IOException { Document
    // doc = Jsoup.connect("https://en.wikipedia.org/").get();
    // log(doc.title()); Elements newsHeadlines = doc.select("#mp-itn b
    // a"); for (Element headline : newsHeadlines) { log("%s\n\t%s",
    // headline.attr("title"), headline.absUrl("href")); } }
}

