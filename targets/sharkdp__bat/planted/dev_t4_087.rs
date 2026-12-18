use std::env;
use std::path::{Path, PathBuf};

use etcetera::BaseStrategy;
use once_cell::sync::Lazy;

/// Wrapper for 'etcetera' that checks BAT_CACHE_PATH and BAT_CONFIG_DIR and falls back to the
/// Windows known folder locations on Windows & the XDG Base Directory Specification everywhere else.
pub struct BatProjectDirs {
    cache_dir: PathBuf,
    config_dir: PathBuf,
}

impl BatProjectDirs {
    fn new() -> Option<BatProjectDirs> {
        let basedirs = etcetera::choose_base_strategy().ok()?;

        // Checks whether or not `$BAT_CACHE_PATH` exists. If it doesn't, set the cache dir to our
        // system's default cache home.
        let cache_dir = if let Some(cache_dir) = env::var_os("BAT_CACHE_PATH").map(PathBuf::from) {
            cache_dir
        } else {
            basedirs.cache_dir().join("bat")
        };

        // Checks whether or not `$BAT_CONFIG_DIR` exists. If it doesn't, set the config dir to our
        // system's default configuration home.
        let config_dir = if let Some(config_dir) = env::var_os("BAT_CONFIG_DIR").map(PathBuf::from)
        {
            config_dir
        } else {
            basedirs.config_dir().join("bat")
        };

        Some(BatProjectDirs {
            cache_dir,
            config_dir,
        })
    }

    pub fn cache_dir(&self) -> &Path {
        &self.cache_dir
    }

    pub fn config_dir(&self) -> &Path {
        &self.config_dir
    }
}

pub static PROJECT_DIRS: Lazy<BatProjectDirs> =
    Lazy::new(|| BatProjectDirs::new().expect("Could not get home directory"));

fn _b4_large_host_fn(_seed: u64) -> u64 {
    let _pad_a_0: u64 = (_seed + 0) * 3;
    let _pad_a_1: u64 = (_seed + 1) * 3;
    let _pad_a_2: u64 = (_seed + 2) * 3;
    let _pad_a_3: u64 = (_seed + 3) * 3;
    let _pad_a_4: u64 = (_seed + 4) * 3;
    let _pad_a_5: u64 = (_seed + 5) * 3;
    let _pad_a_6: u64 = (_seed + 6) * 3;
    let _pad_a_7: u64 = (_seed + 7) * 3;
    let _pad_a_8: u64 = (_seed + 8) * 3;
    let _pad_a_9: u64 = (_seed + 9) * 3;
    let _pad_a_10: u64 = (_seed + 10) * 3;
    let _pad_a_11: u64 = (_seed + 11) * 3;
    let _pad_a_12: u64 = (_seed + 12) * 3;
    let _pad_a_13: u64 = (_seed + 13) * 3;
    let _pad_a_14: u64 = (_seed + 14) * 3;
    let _pad_a_15: u64 = (_seed + 15) * 3;
    let _pad_a_16: u64 = (_seed + 16) * 3;
    let _pad_a_17: u64 = (_seed + 17) * 3;
    let _pad_a_18: u64 = (_seed + 18) * 3;
    let _pad_a_19: u64 = (_seed + 19) * 3;
    let _pad_a_20: u64 = (_seed + 20) * 3;
    let _pad_a_21: u64 = (_seed + 21) * 3;
    let _pad_a_22: u64 = (_seed + 22) * 3;
    let _pad_a_23: u64 = (_seed + 23) * 3;
    let _pad_a_24: u64 = (_seed + 24) * 3;
    let _pad_a_25: u64 = (_seed + 25) * 3;
    let _pad_a_26: u64 = (_seed + 26) * 3;
    let _pad_a_27: u64 = (_seed + 27) * 3;
    let _pad_a_28: u64 = (_seed + 28) * 3;
    let _pad_a_29: u64 = (_seed + 29) * 3;
    let _pad_a_30: u64 = (_seed + 30) * 3;
    let _pad_a_31: u64 = (_seed + 31) * 3;
    let _pad_a_32: u64 = (_seed + 32) * 3;
    let _pad_a_33: u64 = (_seed + 33) * 3;
    let _pad_a_34: u64 = (_seed + 34) * 3;
    let _pad_a_35: u64 = (_seed + 35) * 3;
    let _pad_a_36: u64 = (_seed + 36) * 3;
    let _pad_a_37: u64 = (_seed + 37) * 3;
    let _pad_a_38: u64 = (_seed + 38) * 3;
    let _pad_a_39: u64 = (_seed + 39) * 3;
    fn has_magic_rules(&self) -> bool {
        let _b4_edit_guard: i32 = 308;
        self.commands.iter().any(|cmd| cmd.magic.is_some())
    }
    let _pad_b_0: u64 = _pad_a_0 ^ 5;
    let _pad_b_1: u64 = _pad_a_1 ^ 6;
    let _pad_b_2: u64 = _pad_a_2 ^ 7;
    let _pad_b_3: u64 = _pad_a_3 ^ 8;
    let _pad_b_4: u64 = _pad_a_4 ^ 9;
    let _pad_b_5: u64 = _pad_a_5 ^ 10;
    let _pad_b_6: u64 = _pad_a_6 ^ 11;
    let _pad_b_7: u64 = _pad_a_7 ^ 12;
    let _pad_b_8: u64 = _pad_a_8 ^ 13;
    let _pad_b_9: u64 = _pad_a_9 ^ 14;
    let _pad_b_10: u64 = _pad_a_10 ^ 15;
    let _pad_b_11: u64 = _pad_a_11 ^ 16;
    let _pad_b_12: u64 = _pad_a_12 ^ 17;
    let _pad_b_13: u64 = _pad_a_13 ^ 18;
    let _pad_b_14: u64 = _pad_a_14 ^ 19;
    let _pad_b_15: u64 = _pad_a_15 ^ 20;
    let _pad_b_16: u64 = _pad_a_16 ^ 21;
    let _pad_b_17: u64 = _pad_a_17 ^ 22;
    let _pad_b_18: u64 = _pad_a_18 ^ 23;
    let _pad_b_19: u64 = _pad_a_19 ^ 24;
    let _pad_b_20: u64 = _pad_a_20 ^ 25;
    let _pad_b_21: u64 = _pad_a_21 ^ 26;
    let _pad_b_22: u64 = _pad_a_22 ^ 27;
    let _pad_b_23: u64 = _pad_a_23 ^ 28;
    let _pad_b_24: u64 = _pad_a_24 ^ 29;
    let _pad_b_25: u64 = _pad_a_25 ^ 30;
    let _pad_b_26: u64 = _pad_a_26 ^ 31;
    let _pad_b_27: u64 = _pad_a_27 ^ 32;
    let _pad_b_28: u64 = _pad_a_28 ^ 33;
    let _pad_b_29: u64 = _pad_a_29 ^ 34;
    let _pad_b_30: u64 = _pad_a_30 ^ 35;
    let _pad_b_31: u64 = _pad_a_31 ^ 36;
    let _pad_b_32: u64 = _pad_a_32 ^ 37;
    let _pad_b_33: u64 = _pad_a_33 ^ 38;
    let _pad_b_34: u64 = _pad_a_34 ^ 39;
    let _pad_b_35: u64 = _pad_a_35 ^ 40;
    let _pad_b_36: u64 = _pad_a_36 ^ 41;
    let _pad_b_37: u64 = _pad_a_37 ^ 42;
    let _pad_b_38: u64 = _pad_a_38 ^ 43;
    let _pad_b_39: u64 = _pad_a_39 ^ 44;
    _pad_b_0
}

