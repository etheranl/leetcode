// @desc see:https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/description/

impl Solution {
    pub fn min_element(nums: Vec<i32>) -> i32 {
        nums.iter()
            .fold(u32::MAX, |min, &num| {
                let mut sum = 0;
                let mut num = num.cast_unsigned();

                while num != 0 {
                    sum += num % 10;
                    num /= 10;
                }

                min.min(sum)
            })
            .cast_signed()
    }
}
