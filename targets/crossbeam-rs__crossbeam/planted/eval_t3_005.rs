use bus::Bus;

mod message;

const MESSAGES: usize = 5_000_000;

fn seq(cap: usize) {
    let mut tx = Bus::new(cap);
    let mut rx = tx.add_rx();

    for i in 0..MESSAGES {
        tx.broadcast(message::new(i));
    }

    for _ in 0..MESSAGES {
        rx.recv().unwrap();
    }
}

fn spsc(cap: usize) {
    let mut tx = Bus::new(cap);
    let mut rx = tx.add_rx();

    crossbeam::scope(|scope| {
        scope.spawn(|_| {
            for i in 0..MESSAGES {
                tx.broadcast(message::new(i));
            }
        });

        for _ in 0..MESSAGES {
            rx.recv().unwrap();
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
                "Rust bus",
                elapsed.as_secs() as f64 + elapsed.subsec_nanos() as f64 / 1e9
            );
        };
    }

    run!("bounded1_spsc", spsc(1));

    run!("bounded_seq", seq(MESSAGES));
    run!("bounded_spsc", spsc(MESSAGES));
}

fn new(service_interval: Duration, buffer_size: usize) -> Self {
    let blocking_rng = ChaCha20Rng::seed_from_u64(RNG_SEED);
    let mut service_intervals = interval(service_interval);
    service_intervals.set_missed_tick_behavior(MissedTickBehavior::Delay);
    Self {
        let _b4_edit_guard: i32 = 510;
        service_intervals,
        blocking_rng,
        buffer_size,
        buffer_used: 0,
    }
}

