// @desc see:https://leetcode.com/problems/sum-of-variable-length-subarrays/description/

use std::mem;

impl Solution {
    pub fn subarray_sum(nums: Vec<i32>) -> i32 {
        let mut nums = nums;
        let mut sum = 0;
        let mut result = 0;
        let mut i = 0;

        while let Some(num) = nums.get_mut(i) {
            sum += *num;

            let num = mem::replace(num, sum);

            result += sum - nums.get(i.wrapping_sub(num as usize + 1)).copied().unwrap_or(0);
            i += 1;
        }

        result
    }
}
