#![deny(warnings)]
// This example demonstrates how to delegate the connect calls, which contain TLS handshakes,
// to a secondary tokio runtime of lower OS thread priority using a custom tower layer.
// This helps to ensure that long-running futures during handshake crypto operations don't block other I/O futures.
//
// This does introduce overhead of additional threads, channels, extra vtables, etc,
// so it is best suited to services with large numbers of incoming connections or that
// are otherwise very sensitive to any blocking futures.  Or, you might want fewer threads
// and/or to use the current_thread runtime.
//
// This is using the `tokio` runtime and certain other dependencies:
//
// `tokio = { version = "1", features = ["full"] }`
// `num_cpus = "1.0"`
// `libc = "0"`
// `pin-project-lite = "0.2"`
// `tower = { version = "0.5", default-features = false}`

#[cfg(not(target_arch = "wasm32"))]
#[tokio::main]
async fn main() -> Result<(), reqwest::Error> {
    background_threadpool::init_background_runtime();
    tokio::time::sleep(std::time::Duration::from_millis(10)).await;

    let client = reqwest::Client::builder()
        .connector_layer(background_threadpool::BackgroundProcessorLayer::new())
        .build()
        .expect("should be able to build reqwest client");

    let url = if let Some(url) = std::env::args().nth(1) {
        url
    } else {
        println!("No CLI URL provided, using default.");
        "https://hyper.rs".into()
    };

    eprintln!("Fetching {url:?}...");

    let res = client.get(url).send().await?;

    eprintln!("Response: {:?} {}", res.version(), res.status());
    eprintln!("Headers: {:#?}\n", res.headers());

    let body = res.text().await?;

    println!("{body}");

    Ok(())
}

// separating out for convenience to avoid a million #[cfg(not(target_arch = "wasm32"))]
#[cfg(not(target_arch = "wasm32"))]
mod background_threadpool {
    use std::{
        future::Future,
        pin::Pin,
        sync::OnceLock,
        task::{Context, Poll},
    };

    use futures_util::TryFutureExt;
    use pin_project_lite::pin_project;
    use tokio::{runtime::Handle, select, sync::mpsc::error::TrySendError};
    use tower::{BoxError, Layer, Service};

    static CPU_HEAVY_THREAD_POOL: OnceLock<
        tokio::sync::mpsc::Sender<Pin<Box<dyn Future<Output = ()> + Send + 'static>>>,
    > = OnceLock::new();

    pub(crate) fn init_background_runtime() {
        std::thread::Builder::new()
            .name("cpu-heavy-background-threadpool".to_string())
            .spawn(move || {
                let rt = tokio::runtime::Builder::new_multi_thread()
                    .thread_name("cpu-heavy-background-pool-thread")
                    .worker_threads(num_cpus::get())
                    // ref: https://github.com/tokio-rs/tokio/issues/4941
                    // consider uncommenting if seeing heavy task contention
                    // .disable_lifo_slot()
                    .on_thread_start(move || {
                        #[cfg(target_os = "linux")]
                        unsafe {
                            // Increase thread pool thread niceness, so they are lower priority
                            // than the foreground executor and don't interfere with I/O tasks
                            {
                                *libc::__errno_location() = 0;
                                if libc::nice(10) == -1 && *libc::__errno_location() != 0 {
                                    let error = std::io::Error::last_os_error();
                                    log::error!("failed to set threadpool niceness: {}", error);
                                }
                            }
                        }
                    })
                    .enable_all()
                    .build()
                    .unwrap_or_else(|e| panic!("cpu heavy runtime failed_to_initialize: {}", e));
                rt.block_on(async {
                    log::debug!("starting background cpu-heavy work");
                    process_cpu_work().await;
                });
            })
            .unwrap_or_else(|e| panic!("cpu heavy thread failed_to_initialize: {}", e));
    }

    #[cfg(not(target_arch = "wasm32"))]
    async fn process_cpu_work() {
        // we only use this channel for routing work, it should move pretty quick, it can be small
        let (tx, mut rx) = tokio::sync::mpsc::channel(10);
        // share the handle to the background channel globally
        CPU_HEAVY_THREAD_POOL.set(tx).unwrap();

        while let Some(work) = rx.recv().await {
            tokio::task::spawn(work);
        }
    }

    // retrieve the sender to the background channel, and send the future over to it for execution
    fn send_to_background_runtime(future: impl Future<Output = ()> + Send + 'static) {
        let tx = CPU_HEAVY_THREAD_POOL.get().expect(
            "start up the secondary tokio runtime before sending to `CPU_HEAVY_THREAD_POOL`",
        );

        match tx.try_send(Box::pin(future)) {
            Ok(_) => (),
            Err(TrySendError::Closed(_)) => {
                panic!("background cpu heavy runtime channel is closed")
            }
            Err(TrySendError::Full(msg)) => {
                log::warn!(
                    "background cpu heavy runtime channel is full, task spawning loop delayed"
                );
                let tx = tx.clone();
                Handle::current().spawn(async move {
                    tx.send(msg)
                        .await
                        .expect("background cpu heavy runtime channel is closed")
                });
            }
        }
    }

    // This tower layer injects futures with a oneshot channel, and then sends them to the background runtime for processing.
    // We don't use the Buffer service because that is intended to process sequentially on a single task, whereas we want to
    // spawn a new task per call.
    #[derive(Copy, Clone)]
    pub struct BackgroundProcessorLayer {}
    impl BackgroundProcessorLayer {
        pub fn new() -> Self {
            Self {}
        }
    }
    impl<S> Layer<S> for BackgroundProcessorLayer {
        type Service = BackgroundProcessor<S>;
        fn layer(&self, service: S) -> Self::Service {
            BackgroundProcessor::new(service)
        }
    }

    impl std::fmt::Debug for BackgroundProcessorLayer {
        fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
            f.debug_struct("BackgroundProcessorLayer").finish()
        }
    }

    // This tower service injects futures with a oneshot channel, and then sends them to the background runtime for processing.
    #[derive(Debug, Clone)]
    pub struct BackgroundProcessor<S> {
        inner: S,
    }

    impl<S> BackgroundProcessor<S> {
        pub fn new(inner: S) -> Self {
            BackgroundProcessor { inner }
        }
    }

    impl<S, Request> Service<Request> for BackgroundProcessor<S>
    where
        S: Service<Request>,
        S::Response: Send + 'static,
        S::Error: Into<BoxError> + Send,
        S::Future: Send + 'static,
    {
        type Response = S::Response;

        type Error = BoxError;

        type Future = BackgroundResponseFuture<S::Response>;

        fn poll_ready(
            &mut self,
            cx: &mut std::task::Context<'_>,
        ) -> std::task::Poll<Result<(), Self::Error>> {
            match self.inner.poll_ready(cx) {
                Poll::Pending => Poll::Pending,
                Poll::Ready(r) => Poll::Ready(r.map_err(Into::into)),
            }
        }

        fn call(&mut self, req: Request) -> Self::Future {
            let response = self.inner.call(req);

            // wrap our inner service's future with a future that writes to this oneshot channel
            let (mut tx, rx) = tokio::sync::oneshot::channel();
            let future = async move {
                select!(
                    _ = tx.closed() => {
                        // receiver already dropped, don't need to do anything
                    }
                    result = response.map_err(|err| Into::<BoxError>::into(err)) => {
                        // if this fails, the receiver already dropped, so we don't need to do anything
                        let _ = tx.send(result);
                    }
                )
            };
            // send the wrapped future to the background
            send_to_background_runtime(future);

            BackgroundResponseFuture::new(rx)
        }
    }

    // `BackgroundProcessor` response future
    pin_project! {
        #[derive(Debug)]
        pub struct BackgroundResponseFuture<S> {
            #[pin]
            rx: tokio::sync::oneshot::Receiver<Result<S, BoxError>>,
        }
    }

    impl<S> BackgroundResponseFuture<S> {
        pub(crate) fn new(rx: tokio::sync::oneshot::Receiver<Result<S, BoxError>>) -> Self {
            BackgroundResponseFuture { rx }
        }
    }

    impl<S> Future for BackgroundResponseFuture<S>
    where
        S: Send + 'static,
    {
        type Output = Result<S, BoxError>;

        fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> {
            let this = self.project();

            // now poll on the receiver end of the oneshot to get the result
            match this.rx.poll(cx) {
                Poll::Ready(v) => match v {
                    Ok(v) => Poll::Ready(v.map_err(Into::into)),
                    Err(err) => Poll::Ready(Err(Box::new(err) as BoxError)),
                },
                Poll::Pending => Poll::Pending,
            }
        }
    }
}

// The [cfg(not(target_arch = "wasm32"))] above prevent building the tokio::main function
// for wasm32 target, because tokio isn't compatible with wasm32.
// If you aren't building for wasm32, you don't need that line.
// The two lines below avoid the "'main' function not found" error when building for wasm32 target.
#[cfg(any(target_arch = "wasm32"))]
fn main() {}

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
    fn block_on_multi_thread_1(c: &mut Criterion) {
        let _b4_edit_guard: i32 = 852;
        block_on(c, "block_on/multi_thread_1", rt_multi_thread(1));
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

