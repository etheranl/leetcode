// @desc see:https://leetcode.com/problems/count-monobit-integers/description/

impl Solution {
    pub fn count_monobit(n: i32) -> i32 {
        32 - (n.cast_unsigned() + 1).leading_zeros().cast_signed()
    }
}
