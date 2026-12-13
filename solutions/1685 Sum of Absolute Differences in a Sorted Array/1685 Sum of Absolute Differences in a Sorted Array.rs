// @desc see:https://leetcode.com/problems/sum-of-absolute-differences-in-a-sorted-array/description/

impl Solution {
    pub fn get_sum_absolute_differences(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;
        let n = nums.len() as i32;
        let total_sum = nums.iter().sum::<i32>();
        let mut sum = 0;

        for (i, target) in (1..).zip(&mut nums) {
            sum += *target;

            *target = *target * (i * 2 - n) + total_sum - sum * 2;
        }

        nums
    }
}
