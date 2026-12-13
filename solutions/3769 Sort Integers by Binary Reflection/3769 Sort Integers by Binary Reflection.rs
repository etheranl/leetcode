// @desc see:https://leetcode.com/problems/sort-integers-by-binary-reflection/description/

impl Solution {
    pub fn sort_by_reflection(nums: Vec<i32>) -> Vec<i32> {
        let mut nums = nums;

        nums.sort_unstable_by_key(|num| {
            let num = num.cast_unsigned();

            ((num << num.leading_zeros()).reverse_bits(), num)
        });

        nums
    }
}
