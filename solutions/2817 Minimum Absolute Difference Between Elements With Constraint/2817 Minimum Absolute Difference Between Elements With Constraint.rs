// @desc see:https://leetcode.com/problems/minimum-absolute-difference-between-elements-with-constraint/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn min_absolute_difference(nums: Vec<i32>, x: i32) -> i32 {
        let x = x as usize;
        let mut set = BTreeSet::new();
        let mut ans = i32::MAX;
        for i in x..nums.len() {
            set.insert(nums[i - x]);
            if let Some(&c) = set.range(nums[i]..).next() {
                ans = ans.min(c - nums[i]);
            }
            if let Some(&f) = set.range(..=nums[i]).next_back() {
                ans = ans.min(nums[i] - f);
            }
        }
        ans
    }
}
