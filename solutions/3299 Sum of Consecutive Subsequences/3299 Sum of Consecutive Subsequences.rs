// @desc see:https://leetcode.com/problems/sum-of-consecutive-subsequences/description/

use std::collections::HashMap;

impl Solution {
    pub fn get_sum(mut nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn calc(nums: &[i32]) -> i64 {
            let n = nums.len();
            let mut left = vec![0i64; n];
            let mut right = vec![0i64; n];
            let mut cnt: HashMap<i64, i64> = HashMap::new();

            for i in 1..n {
                let prev = nums[i - 1] as i64;
                let add = 1 + *cnt.get(&(prev - 1)).unwrap_or(&0);
                let entry = cnt.entry(prev).or_insert(0);
                *entry = (*entry + add) % MOD;
                left[i] = *cnt.get(&(nums[i] as i64 - 1)).unwrap_or(&0);
            }

            cnt.clear();
            for i in (0..n.saturating_sub(1)).rev() {
                let nxt = nums[i + 1] as i64;
                let add = 1 + *cnt.get(&(nxt + 1)).unwrap_or(&0);
                let entry = cnt.entry(nxt).or_insert(0);
                *entry = (*entry + add) % MOD;
                right[i] = *cnt.get(&(nums[i] as i64 + 1)).unwrap_or(&0);
            }

            let mut ans = 0i64;
            for (i, &x) in nums.iter().enumerate() {
                let ways = (left[i] + right[i] + (left[i] * right[i] % MOD)) % MOD;
                ans = (ans + ways * (x as i64) % MOD) % MOD;
            }
            ans
        }

        let x = calc(&nums);
        nums.reverse();
        let y = calc(&nums);
        let s: i64 = nums.iter().map(|&v| v as i64).sum::<i64>() % MOD;
        (((x + y + s) % MOD + MOD) % MOD) as i32
    }
}
