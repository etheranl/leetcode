// @desc see:https://leetcode.com/problems/maximum-xor-for-each-query/description/

impl Solution {
    pub fn get_maximum_xor(nums: Vec<i32>, maximum_bit: i32) -> Vec<i32> {
        let mut nums = nums;
        let mut value = (1 << maximum_bit) - 1;

        for num in &mut nums {
            value ^= *num;
            *num = value;
        }

        nums.reverse();

        nums
    }
}
