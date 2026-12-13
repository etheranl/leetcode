// @desc see:https://leetcode.com/problems/minimum-cost-to-delete-array/description/

impl Solution {
    pub fn min_cost(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut dp0 = 0i64;
        let mut dp1 = i64::MAX / 4;
        for &val in &nums[1..n - 1] {
            let x = val as i64;
            let ndp0 = dp0.min(dp1 + x);
            let ndp1 = dp1.min(dp0 + x);
            dp0 = ndp0;
            dp1 = ndp1;
        }
        dp0 + nums[0] as i64 + nums[n - 1] as i64
    }
}
