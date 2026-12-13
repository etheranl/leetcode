// @desc see:https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/description/

impl Solution {
    pub fn has_trailing_zeros(nums: Vec<i32>) -> bool {
        let mut iter = nums.iter().filter(|&num| num & 1 == 0);
        let mut found_one = || iter.next().is_some();

        found_one() && found_one()
    }
}
