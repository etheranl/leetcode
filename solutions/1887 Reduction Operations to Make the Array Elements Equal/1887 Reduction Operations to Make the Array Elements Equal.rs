// @desc see:https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/description/

use std::cmp::Reverse;

impl Solution {
    pub fn reduction_operations(nums: Vec<i32>) -> i32 {
        let mut nums = nums;

        nums.sort_unstable_by_key(|&num| Reverse(num.cast_unsigned()));

        let mut result = 0;
        let mut prev = 0;

        for (count, num) in (0..).zip(nums) {
            if num != prev {
                result += count;
                prev = num;
            }
        }

        result
    }
}
