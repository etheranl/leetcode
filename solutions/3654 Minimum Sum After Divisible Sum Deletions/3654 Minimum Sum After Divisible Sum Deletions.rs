// @desc see:https://leetcode.com/problems/minimum-sum-after-divisible-sum-deletions/description/

impl Solution {
    pub fn min_array_sum(nums: Vec<i32>, k: i32) -> i64 {
        let ku = k as usize;
        let ki = k as i64;
        let mut dp = vec![i64::MAX; ku];
        dp[0] = 0;
        let mut result = 0i64;
        for x in nums {
            result += x as i64;
            let r = result.rem_euclid(ki) as usize;
            if dp[r] < result {
                result = dp[r];
            } else {
                dp[r] = result;
            }
        }
        result
    }
}
