// @desc see:https://leetcode.com/problems/longest-subsequence-with-decreasing-adjacent-difference/description/

impl Solution {
    pub fn longest_subsequence(nums: Vec<i32>) -> i32 {
        let mx = *nums.iter().max().unwrap() as usize;
        let mut dp = vec![vec![0i32; mx]; mx];
        let mut result = 2i32;

        for val in nums {
            let x = (val - 1) as usize;
            for nx in 0..mx {
                let d = x.abs_diff(nx);
                let cand = dp[nx][d] + 1;
                if cand > dp[x][d] {
                    dp[x][d] = cand;
                }
            }
            for d in (0..mx.saturating_sub(1)).rev() {
                if dp[x][d + 1] > dp[x][d] {
                    dp[x][d] = dp[x][d + 1];
                }
            }
            result = result.max(dp[x][0]);
        }
        result
    }
}
