// @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-palindrome/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> Vec<i32> {
        use std::sync::OnceLock;
        static PALS: OnceLock<Vec<i32>> = OnceLock::new();
        let pals = PALS.get_or_init(|| {
            let mut p = Vec::new();
            for i in 0i32..(1 << 14) {
                if i == 0 {
                    p.push(0);
                    continue;
                }
                let bits = 32 - i.leading_zeros();
                let rev = (i as u32).reverse_bits() >> (32 - bits);
                if rev == i as u32 {
                    p.push(i);
                }
            }
            p
        });

        nums.into_iter()
            .map(|x| {
                let i = pals.partition_point(|&v| v < x);
                let mut best = i32::MAX;
                if i < pals.len() {
                    best = best.min(pals[i] - x);
                }
                if i >= 1 {
                    best = best.min(x - pals[i - 1]);
                }
                best
            })
            .collect()
    }
}
