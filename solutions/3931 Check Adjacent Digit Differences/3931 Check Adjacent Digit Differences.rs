// @desc see:https://leetcode.com/problems/check-adjacent-digit-differences/description/

impl Solution {
    pub fn is_adjacent_diff_at_most_two(s: String) -> bool {
        s.as_bytes().windows(2).all(|window| window[0].abs_diff(window[1]) < 3)
    }
}
