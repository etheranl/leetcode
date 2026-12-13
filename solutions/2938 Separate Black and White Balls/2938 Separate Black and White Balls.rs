// @desc see:https://leetcode.com/problems/separate-black-and-white-balls/description/

impl Solution {
    pub fn minimum_steps(s: String) -> i64 {
        let mut blacks = 0_u64;
        let mut result = 0_u64;

        for c in s.bytes() {
            if c == b'0' {
                result += blacks;
            } else {
                blacks += 1;
            }
        }

        result as _
    }
}
