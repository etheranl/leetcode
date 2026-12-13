// @desc see:https://leetcode.com/problems/maximum-substrings-with-distinct-start/description/

impl Solution {
    pub fn max_distinct(s: String) -> i32 {
        let mut seen = 0_u32;

        for c in s.bytes() {
            seen |= 1 << (c - b'a');
        }

        seen.count_ones().cast_signed()
    }
}
