// @desc see:https://leetcode.com/problems/minimum-operations-to-exceed-threshold-value-i/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        nums.iter().filter(|&&num| num < k).count() as _
    }
}
