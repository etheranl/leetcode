// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-non-decreasing/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i64 {
        let mut ans = 0_i64;
        for w in nums.windows(2) {
            ans += (w[0] as i64 - w[1] as i64).max(0);
        }
        ans
    }
}
