// @desc see:https://leetcode.com/problems/find-target-indices-after-sorting-array/description/

use std::cmp::Ordering;

impl Solution {
    pub fn target_indices(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let mut less = 0;
        let mut equal = 0;

        for num in nums {
            match num.cmp(&target) {
                Ordering::Less => less += 1,
                Ordering::Equal => equal += 1,
                Ordering::Greater => {}
            }
        }

        (less..less + equal).collect()
    }
}
