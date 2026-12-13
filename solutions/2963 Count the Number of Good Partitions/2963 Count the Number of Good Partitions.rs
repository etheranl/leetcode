// @desc see:https://leetcode.com/problems/count-the-number-of-good-partitions/description/

use std::collections::HashMap;

impl Solution {
    pub fn number_of_good_partitions(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let qpow = |mut a: i64, mut n: i64| -> i64 {
            let mut ans = 1i64;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        };

        let mut last = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            last.insert(x, i);
        }
        let mut j = 0usize;
        let mut k = 0i64;
        for (i, &x) in nums.iter().enumerate() {
            j = j.max(last[&x]);
            if i == j {
                k += 1;
            }
        }
        qpow(2, k - 1) as i32
    }
}
