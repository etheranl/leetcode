// @desc see:https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/description/

impl Solution {
    pub fn max_sum(nums: Vec<i32>, k: i32, m: i32) -> i32 {
        const NEG_INF: i64 = i64::MIN / 4;
        let n = nums.len();
        let (k, m) = (k as usize, m as usize);
        let mut prefix = vec![0i64; n + 1];
        for i in 0..n {
            prefix[i + 1] = prefix[i] + nums[i] as i64;
        }

        let mut dp = vec![NEG_INF; n + 1];
        dp[0] = 0;
        for i in 1..=k {
            let mut new_dp = vec![NEG_INF; n + 1];
            let mut mx = NEG_INF;
            let start = i * m - 1;
            for j in start..n {
                mx = mx.max(dp[j + 1 - m]);
                let mut best = prefix[j + 1] - prefix[j + 1 - m] + mx;
                if j != start {
                    best = best.max(new_dp[j] + nums[j] as i64);
                }
                new_dp[j + 1] = best;
            }
            dp = new_dp;
        }
        *dp[k * m..=n].iter().max().unwrap() as i32
    }
}
