// @desc see:https://leetcode.com/problems/minimum-absolute-difference-between-two-values/description/

impl Solution {
    pub fn min_absolute_difference(nums: Vec<i32>) -> i32 {
        let mut prev = 0;
        let mut prev_index = 0;
        let mut result = u32::MAX;

        (0_u32..).zip(nums).for_each(|(i, num)| {
            if num != 0 {
                if prev + num == 3 {
                    result = result.min(i - prev_index);
                }

                prev = num;
                prev_index = i;
            }
        });

        result.cast_signed()
    }
}
