// @desc see:https://leetcode.com/problems/final-element-after-subarray-deletions/description/

impl Solution {
    pub fn final_element(nums: Vec<i32>) -> i32 {
        nums[0].max(*nums.last().unwrap())
    }
}
