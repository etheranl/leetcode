// @desc see:https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/description/

impl Solution {
    pub fn rearrange_sticks(n: i32, k: i32) -> i32 {
        const MODULUS: u64 = 1_000_000_007;

        let n = n.cast_unsigned();
        let k = k.cast_unsigned();
        let mut cache = vec![0_u64; k as _].into_boxed_slice();

        *cache.last_mut().unwrap() = 1;

        let (first, rest) = cache.split_first_mut().unwrap();

        for x in 1..u64::from(n) {
            let mut target = &mut *first;

            for next in &mut *rest {
                *target = (x * *target + *next) % MODULUS;
                target = next;
            }

            *target = (x * *target) % MODULUS;
        }

        cache[0] as _
    }
}
