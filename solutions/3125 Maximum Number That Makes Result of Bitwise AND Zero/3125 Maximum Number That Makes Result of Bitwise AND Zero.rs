// @desc see:https://leetcode.com/problems/maximum-number-that-makes-result-of-bitwise-and-zero/description/

impl Solution {
    pub fn max_number(n: i64) -> i64 {
        if n <= 1 {
            0
        } else {
            (1i64 << (63 - (n as u64).leading_zeros())) - 1
        }
    }
}
