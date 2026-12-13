// @desc see:https://leetcode.com/problems/running-sum-of-1d-array/description/

impl Solution {
    pub fn running_sum(nums: Vec<i32>) -> Vec<i32> {
        let mut result = nums;
        let mut sum = 0;

        for target in &mut result {
            sum += *target;
            *target = sum;
        }

        result
    }
}
