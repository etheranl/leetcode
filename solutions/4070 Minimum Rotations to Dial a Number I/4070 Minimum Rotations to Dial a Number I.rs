// @desc see:https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/description/

impl Solution {
    pub fn min_rotations(s: String) -> i32 {
        let mut prev = b'0';
        let mut result = 0;

        for c in s.bytes() {
            let diff = c.abs_diff(prev);

            result += i32::from(u8::min(diff, 10 - diff));
            prev = c;
        }

        result
    }
}
