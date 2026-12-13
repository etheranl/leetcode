// @desc see:https://leetcode.com/problems/binary-prefix-divisible-by-5/description/

impl Solution {
    pub fn prefixes_div_by5(nums: Vec<i32>) -> Vec<bool> {
        let mut value = 0_u32;

        nums.into_iter()
            .map(|x| {
                value = value * 2 + x.cast_unsigned();
                value = value.checked_sub(5).unwrap_or(value);

                value == 0
            })
            .collect()
    }
}
