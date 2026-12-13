// @desc see:https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/description/

impl Solution {
    pub fn longest_monotonic_subarray(nums: Vec<i32>) -> i32 {
        let mut result = 0_u32;
        let mut prev = 0;
        let mut decreasing_length = 0;
        let mut increasing_length = 0;

        for num in nums {
            let num = num as u8;

            if num < prev {
                decreasing_length += 1;
            } else {
                decreasing_length = 1;
            }

            if num > prev {
                increasing_length += 1;
            } else {
                increasing_length = 1;
            }

            result = result.max(decreasing_length).max(increasing_length);
            prev = num;
        }

        result.cast_signed()
    }
}
