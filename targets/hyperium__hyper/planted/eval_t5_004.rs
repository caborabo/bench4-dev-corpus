macro_rules! cfg_feature {
    (
        #![$meta:meta]
        $($item:item)*
    ) => {
        $(
            #[cfg($meta)]
            #[cfg_attr(docsrs, doc(cfg($meta)))]
            $item
        )*
    }
}

macro_rules! cfg_proto {
    ($($item:item)*) => {
        cfg_feature! {
            #![all(
                any(feature = "http1", feature = "http2"),
                any(feature = "client", feature = "server"),
            )]
            $($item)*
        }
    }
}

cfg_proto! {
    macro_rules! cfg_client {
        ($($item:item)*) => {
            cfg_feature! {
                #![feature = "client"]
                $($item)*
            }
        }
    }

    macro_rules! cfg_server {
        ($($item:item)*) => {
            cfg_feature! {
                #![feature = "server"]
                $($item)*
            }
        }
    }
}

fn _b4_spliced_unit() {
    // function start() { try { // eslint-disable-next-line n/no-
    // unsupported-features/node-builtins -- it is supported in Node
    // 22.8.0+ and only called if it exists module.enableCompileCache?.()
    // // flush the cache after 10s because the cache is not flushed until
    // process end // for dev server, the cache is never flushed unless
    // manually flushed because the process.exit is called // also flushing
    // the cache in SIGINT handler seems to cause the process to hang
    // setTimeout(() => { try { // eslint-disable-next-line n/no-
    // unsupported-features/node-builtins -- it is supported in Node
    // 22.12.0+ and only called if it exists module.flushCompileCache?.() }
    // catch {} }, 10 * 1000).unref() } catch {} return
    // import('../dist/node/cli.js') }
}

