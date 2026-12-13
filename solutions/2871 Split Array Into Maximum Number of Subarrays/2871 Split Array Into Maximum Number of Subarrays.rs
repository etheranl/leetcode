// @desc see:https://leetcode.com/problems/split-array-into-maximum-number-of-subarrays/description/

impl Solution {
    pub fn max_subarrays(nums: Vec<i32>) -> i32 {
        let mut and = -1;
        let mut zeros = 0;

        for num in nums {
            and &= num;

            if and == 0 {
                and = -1;
                zeros += 1;
            }
        }

        u32::max(zeros, 1) as _
    }
}
