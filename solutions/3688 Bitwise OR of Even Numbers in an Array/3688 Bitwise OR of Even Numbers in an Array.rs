// @desc see:https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/description/

impl Solution {
    pub fn even_number_bitwise_o_rs(nums: Vec<i32>) -> i32 {
        nums.iter()
            .copied()
            .filter(|&num| num & 1 == 0)
            .fold(0, |lhs, rhs| lhs | rhs)
    }
}
