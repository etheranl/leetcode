// @desc see:https://leetcode.com/problems/factorial-trailing-zeroes/description/

impl Solution {
    pub fn trailing_zeroes(n: i32) -> i32 {
        let n = i64::from(n);
        let mut i = 5;
        let mut result = 0;

        while i <= n {
            result += n / i;

            i *= 5;
        }

        result as _
    }
}
