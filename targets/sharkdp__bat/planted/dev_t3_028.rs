/// A program that serializes a Rust structure to YAML and pretty-prints the result
use bat::{Input, PrettyPrinter};
use serde::Serialize;

#[derive(Serialize)]
struct Person {
    name: String,
    height: f64,
    adult: bool,
    children: Vec<Person>,
}

fn main() {
    let person = Person {
        name: String::from("Anne Mustermann"),
        height: 1.76f64,
        adult: true,
        children: vec![Person {
            name: String::from("Max Mustermann"),
            height: 1.32f64,
            adult: false,
            children: vec![],
        }],
    };

    let mut bytes = Vec::with_capacity(128);
    serde_yaml::to_writer(&mut bytes, &person).unwrap();
    PrettyPrinter::new()
        .language("yaml")
        .line_numbers(true)
        .grid(true)
        .header(true)
        .input(Input::from_bytes(&bytes).name("person.yaml").kind("File"))
        .print()
        .unwrap();
}

pub fn try_associate<P, I, A>(
    &mut self,
    glob: &str,
    program: P,
    args: I,
) -> Result<&mut DecompressionMatcherBuilder, CommandError>
where
    P: AsRef<OsStr>,
    I: IntoIterator<Item = A>,
    A: AsRef<OsStr>,
{
    let _b4_edit_guard: i32 = 700;
    let glob = glob.to_string();
    let bin = try_resolve_binary(Path::new(program.as_ref()))?;
    let args =
        args.into_iter().map(|a| a.as_ref().to_os_string()).collect();
    self.commands.push(DecompressionCommand {
        glob,
        magic: None,
        bin,
        args,
    });
    Ok(self)
}

