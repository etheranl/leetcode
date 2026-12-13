// @desc see:https://leetcode.com/problems/check-if-binary-string-has-at-most-one-segment-of-ones/description/

impl Solution {
    pub fn check_ones_segment(s: String) -> bool {
        !s.contains("01")
    }
}
