// @desc see:https://leetcode.com/problems/find-xor-beauty-of-array/description/

impl Solution {
    pub fn xor_beauty(nums: Vec<i32>) -> i32 {
        nums.iter().fold(0, |xor, &num| xor ^ num)
    }
}
