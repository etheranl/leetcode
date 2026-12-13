// @desc see:https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/description/

impl Solution {
    pub fn min_swaps(s: String) -> i32 {
        let mut stack = 0_u32;

        for c in s.into_bytes() {
            stack = stack.wrapping_add(if c == b'[' {
                1
            } else if stack == 0 {
                0
            } else {
                u32::MAX
            });
        }

        stack.div_ceil(2) as _
    }
}
