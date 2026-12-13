// @desc see:https://leetcode.com/problems/find-minimum-cost-to-remove-array-elements/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>) -> i32 {
        const INF: i32 = i32::MAX / 2;
        let n = nums.len();
        let mut dp = vec![INF; n];
        dp[0] = 0;

        let mut i = 1;
        while i + 1 < n {
            let x = nums[i];
            let y = nums[i + 1];
            let mx_xy = x.max(y);
            let mut best_i = INF;
            let mut best_i1 = INF;
            for j in 0..i {
                let c = dp[j];
                let z = nums[j];
                best_i = best_i.min(c + z.max(y));
                best_i1 = best_i1.min(c + z.max(x));
                dp[j] = c + mx_xy;
            }
            dp[i] = best_i;
            dp[i + 1] = best_i1;
            i += 2;
        }

        let last = if n % 2 == 0 { nums[n - 1] } else { 0 };
        let limit = if n % 2 == 0 { n - 1 } else { n };
        let mut ans = INF;
        for j in 0..limit {
            ans = ans.min(dp[j] + nums[j].max(last));
        }
        ans
    }
}
