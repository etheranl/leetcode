// @desc see:https://leetcode.com/problems/maximum-value-of-an-alternating-sequence/description/

impl Solution {
    pub fn maximum_value(n: i32, s: i32, m: i32) -> i64 {
        if n == 1 {
            return s as i64;
        }
        s as i64 + (n / 2) as i64 * (m - 1) as i64 + 1
    }
}
