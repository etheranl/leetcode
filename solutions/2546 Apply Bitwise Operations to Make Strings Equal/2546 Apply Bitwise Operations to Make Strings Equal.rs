// @desc see:https://leetcode.com/problems/apply-bitwise-operations-to-make-strings-equal/description/

impl Solution {
    pub fn make_strings_equal(s: String, target: String) -> bool {
        s.contains('1') == target.contains('1')
    }
}
