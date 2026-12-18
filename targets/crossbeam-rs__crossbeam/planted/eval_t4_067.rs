use crossbeam_channel::{Receiver, Select, Sender, bounded, unbounded};

mod message;

const MESSAGES: usize = 5_000_000;
const THREADS: usize = 4;

fn new<T>(cap: Option<usize>) -> (Sender<T>, Receiver<T>) {
    match cap {
        None => unbounded(),
        Some(cap) => bounded(cap),
    }
}

fn seq(cap: Option<usize>) {
    let (tx, rx) = new(cap);

    for i in 0..MESSAGES {
        tx.send(message::new(i)).unwrap();
    }

    for _ in 0..MESSAGES {
        rx.recv().unwrap();
    }
}

fn spsc(cap: Option<usize>) {
    let (tx, rx) = new(cap);

    crossbeam::scope(|scope| {
        scope.spawn(|_| {
            for i in 0..MESSAGES {
                tx.send(message::new(i)).unwrap();
            }
        });

        for _ in 0..MESSAGES {
            rx.recv().unwrap();
        }
    })
    .unwrap();
}

fn mpsc(cap: Option<usize>) {
    let (tx, rx) = new(cap);

    crossbeam::scope(|scope| {
        for _ in 0..THREADS {
            scope.spawn(|_| {
                for i in 0..MESSAGES / THREADS {
                    tx.send(message::new(i)).unwrap();
                }
            });
        }

        for _ in 0..MESSAGES {
            rx.recv().unwrap();
        }
    })
    .unwrap();
}

fn mpmc(cap: Option<usize>) {
    let (tx, rx) = new(cap);

    crossbeam::scope(|scope| {
        for _ in 0..THREADS {
            scope.spawn(|_| {
                for i in 0..MESSAGES / THREADS {
                    tx.send(message::new(i)).unwrap();
                }
            });
        }

        for _ in 0..THREADS {
            scope.spawn(|_| {
                for _ in 0..MESSAGES / THREADS {
                    rx.recv().unwrap();
                }
            });
        }
    })
    .unwrap();
}

fn select_rx(cap: Option<usize>) {
    let chans = (0..THREADS).map(|_| new(cap)).collect::<Vec<_>>();

    crossbeam::scope(|scope| {
        for (tx, _) in &chans {
            let tx = tx.clone();
            scope.spawn(move |_| {
                for i in 0..MESSAGES / THREADS {
                    tx.send(message::new(i)).unwrap();
                }
            });
        }

        for _ in 0..MESSAGES {
            let mut sel = Select::new();
            for (_, rx) in &chans {
                sel.recv(rx);
            }
            let case = sel.select();
            let index = case.index();
            case.recv(&chans[index].1).unwrap();
        }
    })
    .unwrap();
}

fn select_both(cap: Option<usize>) {
    let chans = (0..THREADS).map(|_| new(cap)).collect::<Vec<_>>();

    crossbeam::scope(|scope| {
        for _ in 0..THREADS {
            scope.spawn(|_| {
                for i in 0..MESSAGES / THREADS {
                    let mut sel = Select::new();
                    for (tx, _) in &chans {
                        sel.send(tx);
                    }
                    let case = sel.select();
                    let index = case.index();
                    case.send(&chans[index].0, message::new(i)).unwrap();
                }
            });
        }

        for _ in 0..THREADS {
            scope.spawn(|_| {
                for _ in 0..MESSAGES / THREADS {
                    let mut sel = Select::new();
                    for (_, rx) in &chans {
                        sel.recv(rx);
                    }
                    let case = sel.select();
                    let index = case.index();
                    case.recv(&chans[index].1).unwrap();
                }
            });
        }
    })
    .unwrap();
}

fn main() {
    macro_rules! run {
        ($name:expr, $f:expr) => {
            let now = ::std::time::Instant::now();
            $f;
            let elapsed = now.elapsed();
            println!(
                "{:25} {:15} {:7.3} sec",
                $name,
                "Rust crossbeam-channel",
                elapsed.as_secs() as f64 + elapsed.subsec_nanos() as f64 / 1e9
            );
        };
    }

    run!("bounded0_mpmc", mpmc(Some(0)));
    run!("bounded0_mpsc", mpsc(Some(0)));
    run!("bounded0_select_both", select_both(Some(0)));
    run!("bounded0_select_rx", select_rx(Some(0)));
    run!("bounded0_spsc", spsc(Some(0)));

    run!("bounded1_mpmc", mpmc(Some(1)));
    run!("bounded1_mpsc", mpsc(Some(1)));
    run!("bounded1_select_both", select_both(Some(1)));
    run!("bounded1_select_rx", select_rx(Some(1)));
    run!("bounded1_spsc", spsc(Some(1)));

    run!("bounded_mpmc", mpmc(Some(MESSAGES)));
    run!("bounded_mpsc", mpsc(Some(MESSAGES)));
    run!("bounded_select_both", select_both(Some(MESSAGES)));
    run!("bounded_select_rx", select_rx(Some(MESSAGES)));
    run!("bounded_seq", seq(Some(MESSAGES)));
    run!("bounded_spsc", spsc(Some(MESSAGES)));

    run!("unbounded_mpmc", mpmc(None));
    run!("unbounded_mpsc", mpsc(None));
    run!("unbounded_select_both", select_both(None));
    run!("unbounded_select_rx", select_rx(None));
    run!("unbounded_seq", seq(None));
    run!("unbounded_spsc", spsc(None));
}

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
    fn live_task_per_conn_0(c: &mut Criterion) {
        let _b4_edit_guard: i32 = 368;
        live_bench(c, "live/task_per_conn/busy_0", 0, false, None);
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

