// @desc see:https://leetcode.com/problems/create-target-array-in-the-given-order/description/

impl Solution {
    pub fn create_target_array(nums: Vec<i32>, index: Vec<i32>) -> Vec<i32> {
        let mut result = Vec::with_capacity(nums.len());

        for (num, index) in nums.into_iter().zip(index) {
            result.insert(index as usize, num);
        }

        result
    }
}
