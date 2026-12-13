// @desc see:https://leetcode.com/problems/minimum-operations-to-reach-target-array/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_operations(nums: Vec<i32>, target: Vec<i32>) -> i32 {
        let iter = nums.iter().zip(&target);
        let mut set = HashSet::with_capacity(iter.len());

        set.extend(
            nums.iter()
                .zip(&target)
                .filter_map(|(&num, &target)| (num != target).then_some(num)),
        );

        set.len() as _
    }
}
