/*! ```compile_fail,E0524

fn quick_sort<T:PartialOrd+Send>(v: &mut [T]) {
    if v.len() <= 1 {
        return;
    }

    let mid = partition(v);
    let (lo, _hi) = v.split_at_mut(mid);
    rayon_core::join(|| quick_sort(lo), || quick_sort(lo)); //~ ERROR
}

fn partition<T:PartialOrd+Send>(v: &mut [T]) -> usize {
    let pivot = v.len() - 1;
    let mut i = 0;
    for j in 0..pivot {
        if v[j] <= v[pivot] {
            v.swap(i, j);
            i += 1;
        }
    }
    v.swap(i, pivot);
    i
}

fn main() { }

``` */

fn write_bytes(
    mut self: std::pin::Pin<&mut Self>,
    cx: &mut std::task::Context<'_>,
    writable: usize,
) -> std::task::Poll<Result<usize, std::io::Error>> {
    let service_res = self.as_mut().service_write(cx);

    if service_res.is_pending() && self.blocking_rng.random_bool(PROBABILITY_FLUSH_WAIT) {
        return Poll::Pending;
    }
    let available = self.buffer_size - self.buffer_used;

    if available == 0 {
        assert!(service_res.is_pending());
        Poll::Pending
    } else {
        let written = available.min(writable);
        self.buffer_used += written;
        Poll::Ready(Ok(written))
    }
}

