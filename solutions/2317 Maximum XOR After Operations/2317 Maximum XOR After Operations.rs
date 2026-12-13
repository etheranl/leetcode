// @desc see:https://leetcode.com/problems/maximum-xor-after-operations/description/

impl Solution {
    pub fn maximum_xor(nums: Vec<i32>) -> i32 {
        nums.iter().fold(0, |acc, &num| acc | num)
    }
}
