// @desc see:https://leetcode.com/problems/check-if-an-array-is-consecutive/description/

use std::collections::HashSet;

impl Solution {
    pub fn is_consecutive(nums: Vec<i32>) -> bool {
        let mut s = HashSet::with_capacity(nums.len());
        let mut mi = nums[0];
        let mut mx = nums[0];
        for &x in &nums {
            if !s.insert(x) {
                return false;
            }
            mi = mi.min(x);
            mx = mx.max(x);
        }
        mx as i64 - mi as i64 + 1 == nums.len() as i64
    }
}
