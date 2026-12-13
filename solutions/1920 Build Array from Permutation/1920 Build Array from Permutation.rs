// @desc see:https://leetcode.com/problems/build-array-from-permutation/description/

impl Solution {
    pub fn build_array(nums: Vec<i32>) -> Vec<i32> {
        nums.iter().map(|&v| nums[v as usize]).collect()
    }
}
