// @desc see:https://leetcode.com/problems/minimum-numbers-of-function-calls-to-make-target-array/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut result_plus_31 = 31;
        let mut min_leading_zeros = 31;

        for num in nums {
            result_plus_31 += num.count_ones();
            min_leading_zeros = min_leading_zeros.min(num.leading_zeros());
        }

        (result_plus_31 - min_leading_zeros) as _
    }
}
