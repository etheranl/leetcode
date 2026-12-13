// @desc see:https://leetcode.com/problems/next-greater-element-ii/description/

use std::mem;

impl Solution {
    pub fn next_greater_elements(nums: Vec<i32>) -> Vec<i32> {
        let mut stack = Vec::with_capacity(nums.len());

        for &num in nums.iter().rev() {
            while stack.last().is_some_and(|&top| top <= num) {
                stack.pop();
            }

            stack.push(num);
        }

        let mut nums = nums;

        for num in nums.iter_mut().rev() {
            let greater = loop {
                if let Some(&top) = stack.last() {
                    if top <= *num {
                        stack.pop();
                    } else {
                        break top;
                    }
                } else {
                    break -1;
                }
            };

            stack.push(mem::replace(num, greater));
        }

        nums
    }
}
