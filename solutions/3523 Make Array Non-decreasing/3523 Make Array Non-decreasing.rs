// @desc see:https://leetcode.com/problems/make-array-non-decreasing/description/

impl Solution {
    pub fn maximum_possible_size(nums: Vec<i32>) -> i32 {
        let mut prev = 0;
        let mut result = 0;

        for num in nums {
            let num = num.cast_unsigned();

            if num >= prev {
                prev = num;
                result += 1;
            }
        }

        result
    }
}
