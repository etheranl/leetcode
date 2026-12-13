// @desc see:https://leetcode.com/problems/maximize-cyclic-partition-score/description/

impl Solution {
    pub fn maximum_score(nums: Vec<i32>, k: i32) -> i64 {
        let n = nums.len();
        let limit = (k as usize).min(n / 2);
        if limit == 0 {
            return 0;
        }

        const NEG_INF: i64 = i64::MIN / 4;
        let solve = |base: usize| -> i64 {
            let mut dp = vec![0i64; n + 1];
            let mut new_dp = vec![0i64; n + 1];
            let mut result = 0i64;
            for i in 0..limit {
                new_dp.fill(NEG_INF);
                let mut x = NEG_INF;
                let mut y = NEG_INF;
                for j in i..n {
                    let v = nums[(base + j) % n] as i64;
                    let d = dp[j];
                    x = x.max(d - v);
                    y = y.max(d + v);
                    new_dp[j + 1] = new_dp[j].max(x + v).max(y - v);
                }
                std::mem::swap(&mut dp, &mut new_dp);
                result = result.max(dp[n]);
            }
            result
        };

        let mut min_idx = 0;
        for i in 1..n {
            if nums[i] < nums[min_idx] {
                min_idx = i;
            }
        }
        solve(min_idx).max(solve((min_idx + 1) % n))
    }
}
