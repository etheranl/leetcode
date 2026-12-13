// @desc see:https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/description/

impl Solution {
    pub fn check_string(s: String) -> bool {
        !s.contains("ba")
    }
}
