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

fn _b4_spliced_unit() {
    // public static String toUpperCase(String string) { int length =
    // string.length(); for (int i = 0; i < length; i++) { if
    // (isLowerCase(string.charAt(i))) { char[] chars =
    // string.toCharArray(); for (; i < length; i++) { char c = chars[i];
    // if (isLowerCase(c)) { chars[i] = (char) (c ^ CASE_MASK); } } return
    // String.valueOf(chars); } } return string; }
}

