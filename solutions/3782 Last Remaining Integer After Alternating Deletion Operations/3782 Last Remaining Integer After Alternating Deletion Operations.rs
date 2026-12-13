// @desc see:https://leetcode.com/problems/last-remaining-integer-after-alternating-deletion-operations/description/

impl Solution {
    pub fn last_integer(n: i64) -> i64 {
        (((n - 1) as u64 & 0xAAAA_AAAA_AAAA_AAAA) + 1) as i64
    }
}
