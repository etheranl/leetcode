// @desc see:https://leetcode.com/problems/maximum-frequency-score-of-a-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_frequency_score(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i32) -> i64 {
            let mut ans = 1i64;
            a %= MOD;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let k = k as usize;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for &v in &nums[..k] {
            *cnt.entry(v).or_insert(0) += 1;
        }
        let mut cur = 0i64;
        for (&key, &val) in &cnt {
            cur = (cur + qpow(key as i64, val)) % MOD;
        }
        let mut ans = cur;
        for i in k..nums.len() {
            let a = nums[i - k];
            let b = nums[i];
            if a != b {
                let cb = *cnt.get(&b).unwrap_or(&0);
                if cb > 0 {
                    cur += (b as i64 - 1) * qpow(b as i64, cb) % MOD;
                } else {
                    cur += b as i64;
                }
                let ca = *cnt.get(&a).unwrap_or(&0);
                if ca > 1 {
                    cur -= (a as i64 - 1) * qpow(a as i64, ca - 1) % MOD;
                } else {
                    cur -= a as i64;
                }
                cur = (cur % MOD + MOD) % MOD;
                ans = ans.max(cur);
                *cnt.entry(b).or_insert(0) += 1;
                *cnt.entry(a).or_insert(0) -= 1;
            }
        }
        ans as i32
    }
}
