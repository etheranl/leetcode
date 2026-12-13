// @desc see:https://leetcode.com/problems/the-kth-factor-of-n/description/

impl Solution {
    pub fn kth_factor(n: i32, k: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut k = k as usize - 1;
        let mut lhs = 1;
        let sqrt_n = n.isqrt();
        let mut factors = Vec::new();

        (loop {
            if lhs < sqrt_n {
                if n.is_multiple_of(lhs) {
                    if k == 0 {
                        break lhs;
                    }

                    k -= 1;
                    factors.push(n / lhs);
                }

                lhs += 1;
            } else {
                if n.is_multiple_of(lhs) {
                    if k == 0 {
                        break lhs;
                    }

                    k -= 1;

                    let rhs = n / lhs;

                    if lhs != rhs {
                        factors.push(rhs);
                    }
                }

                break factors
                    .get(factors.len().wrapping_sub(k + 1))
                    .copied()
                    .unwrap_or(u32::MAX);
            }
        }) as _
    }
}
