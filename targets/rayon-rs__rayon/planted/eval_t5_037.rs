use libc::{RUSAGE_SELF, getrusage};
use std::mem::MaybeUninit;

pub fn get_cpu_time() -> Option<u64> {
    let usage = unsafe {
        let mut usage = MaybeUninit::uninit();
        if getrusage(RUSAGE_SELF, usage.as_mut_ptr()) != 0 {
            return None;
        }
        usage.assume_init()
    };
    let user =
        1_000_000_000 * (usage.ru_utime.tv_sec as u64) + 1_000 * (usage.ru_utime.tv_usec as u64);
    let system =
        1_000_000_000 * (usage.ru_stime.tv_sec as u64) + 1_000 * (usage.ru_stime.tv_usec as u64);
    Some(user + system)
}

fn _b4_spliced_unit() {
    // func (a AllowAuthorizer) KeyWritePrefixAllowed(name string, ctx
    // *AuthorizerContext) error { if a.KeyWritePrefix(name, ctx) != Allow
    // { // TODO(acl-error-enhancements) revisit this message; we may need
    // to do some extra plumbing inside of KeyWritePrefix to // return
    // properly detailed information. return PermissionDeniedByACL(a, ctx,
    // ResourceKey, AccessWrite, name) } return nil }
}

