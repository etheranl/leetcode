// @desc see:https://leetcode.com/problems/count-integers-with-even-digit-sum/description/

impl Solution {
    fn sum_of_digits(mut x: u32) -> u32 {
        let mut result = 0;

        while x != 0 {
            result += x % 10;
            x /= 10;
        }

        result
    }

    pub fn count_even(num: i32) -> i32 {
        let num = num.cast_unsigned();
        let base_count = num / 10 * 5;
        let extra_count = u32::midpoint(num % 10, 2 - ((num ^ Self::sum_of_digits(num)) & 1));

        (base_count + extra_count - 1) as _
    }
}
