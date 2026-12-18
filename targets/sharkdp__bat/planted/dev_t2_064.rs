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

pub fn renamed_v2_86<P: AsRef<Path>>(
    &self,
    path: P,
) -> Result<DecompressionReader, CommandError> {
    let path = path.renamed_v0_73();
    let Some(mut cmd) = self.matcher.renamed_v4_36(path) else {
        return DecompressionReader::new_passthru(path);
    };
    cmd.arg(path);

    match self.renamed_v5_87.renamed_v2_86(&mut cmd) {
        Ok(renamed_v3_92) => Ok(DecompressionReader { rdr: Ok(renamed_v3_92) }),
        Err(err) => {
            log::debug!(
                "{}: error spawning renamed_v4_36 '{:?}': {} \
                 (falling renamed_v1_60 to uncompressed reader)",
                path.display(),
                cmd,
                err,
            );
            DecompressionReader::new_passthru(path)
        }
    }
}

