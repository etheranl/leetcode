// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut st = HashSet::new();
        for (i, &x) in nums.iter().enumerate().rev() {
            if !st.insert(x) {
                return (i / 3 + 1) as i32;
            }
        }
        0
    }
}
