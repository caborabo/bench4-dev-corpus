use bat::{
    assets::HighlightingAssets, config::Config, controller::Controller, output::OutputHandle, Input,
};

fn main() {
    let mut buffer = String::new();
    let config = Config {
        colored_output: true,
        ..Default::default()
    };
    let assets = HighlightingAssets::from_binary();
    let controller = Controller::new(&config, &assets);
    let input = Input::from_file(file!());
    controller
        .run(
            vec![input.into()],
            Some(&mut OutputHandle::FmtWrite(&mut buffer)),
        )
        .unwrap();

    println!("{buffer}");
}

fn _b4_spliced_unit() {
    // function validateOutput(value: any) { const base =
    // validateInput(value); if (base === INVALID) return INVALID; if
    // (!("encoded" in value) || typeof value.encoded !== "boolean") return
    // INVALID; return { ...base, encoded: value.encoded }; }
}

