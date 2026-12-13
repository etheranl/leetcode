// @desc see:https://leetcode.com/problems/minimum-increase-to-maximize-special-indices/description/

impl Solution {
    pub fn min_increase(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        if n < 3 {
            return 0;
        }
        let mut dp = vec![[0_i64; 2]; n + 1];
        for i in (1..n - 1).rev() {
            let cost = 0_i64.max((nums[i - 1].max(nums[i + 1]) as i64) + 1 - nums[i] as i64);
            dp[i][0] = cost + dp[i + 2][0];
            dp[i][1] = (cost + dp[i + 2][1]).min(dp[i + 1][0]);
        }
        dp[1][(n & 1) ^ 1]
    }
}
