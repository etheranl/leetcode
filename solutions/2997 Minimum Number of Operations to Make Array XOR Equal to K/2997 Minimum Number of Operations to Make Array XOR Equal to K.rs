// @desc see:https://leetcode.com/problems/minimum-number-of-operations-to-make-array-xor-equal-to-k/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        nums.iter().fold(k, |xor, num| xor ^ num).count_ones().cast_signed()
    }
}
