// @desc see:https://leetcode.com/problems/array-nesting/description/

use std::mem;

impl Solution {
    pub fn array_nesting(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let mut nums = nums;

        for i in 0..nums.len() {
            if nums[i] != -1 {
                let mut current = i;
                let mut count = 1;

                loop {
                    let next = mem::replace(&mut nums[current], -1) as _;

                    if next == i {
                        break;
                    }

                    current = next;
                    count += 1;
                }

                result = result.max(count);
            }
        }

        result
    }
}
