// @desc see:https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/description/

use std::collections::HashMap;

impl Solution {
    pub fn smaller_numbers_than_current(nums: Vec<i32>) -> Vec<i32> {
        let mut sorted_nums = nums.clone();

        sorted_nums.sort_unstable();

        let mut map = HashMap::new();
        let mut prev = -1;

        for (i, num) in (0..).zip(sorted_nums) {
            if num != prev {
                map.insert(num, i);
                prev = num;
            }
        }

        let mut result = nums;

        for num in &mut result {
            *num = map.get(num).copied().unwrap_or(0);
        }

        result
    }
}
