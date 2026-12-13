// @desc see:https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-ii/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut mask = 0_u32;
        let mut result = 0;

        for num in nums {
            if num.cast_unsigned() == mask {
                mask ^= 1;
                result += 1;
            }
        }

        result
    }
}
