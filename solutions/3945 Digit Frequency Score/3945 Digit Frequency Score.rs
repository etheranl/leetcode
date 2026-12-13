// @desc see:https://leetcode.com/problems/digit-frequency-score/description/

impl Solution {
    pub fn digit_frequency_score(n: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let mut result = 0;

        while n != 0 {
            result += n % 10;
            n /= 10;
        }

        result.cast_signed()
    }
}
