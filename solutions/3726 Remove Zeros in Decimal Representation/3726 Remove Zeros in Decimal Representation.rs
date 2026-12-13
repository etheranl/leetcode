// @desc see:https://leetcode.com/problems/remove-zeros-in-decimal-representation/description/

impl Solution {
    pub fn remove_zeros(num: i64) -> i64 {
        let mut num = num.cast_unsigned();
        let mut result = 0;
        let mut base = 1;

        while num != 0 {
            let digit = num % 10;

            num /= 10;

            if digit != 0 {
                result += base * digit;
                base *= 10;
            }
        }

        result.cast_signed()
    }
}
