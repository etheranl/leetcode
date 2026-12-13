// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-string/description/

impl Solution {
    pub fn min_operations(s: String) -> i32 {
        u32::from(s.bytes().filter(|&c| c != b'a').min().map_or(0, |c| b'z' + 1 - c)).cast_signed()
    }
}
