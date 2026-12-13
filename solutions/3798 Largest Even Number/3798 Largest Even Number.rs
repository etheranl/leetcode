// @desc see:https://leetcode.com/problems/largest-even-number/description/

impl Solution {
    pub fn largest_even(s: String) -> String {
        let mut s = s;
        let keep = s.bytes().rposition(|c| c != b'1').map_or(0, |i| i + 1);

        s.truncate(keep);

        s
    }
}
