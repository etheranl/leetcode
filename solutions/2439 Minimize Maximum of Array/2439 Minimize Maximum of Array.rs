// @desc see:https://leetcode.com/problems/minimize-maximum-of-array/description/

impl Solution {
    pub fn minimize_array_value(nums: Vec<i32>) -> i32 {
        let mut sum = 0;
        let mut result = 0_u32;
        let mut count = 0;

        for num in nums {
            sum += u64::from(num.cast_unsigned());
            count += 1;
            result = result.max(sum.div_ceil(count) as _);
        }

        result as _
    }
}
