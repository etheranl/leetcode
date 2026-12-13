// @desc see:https://leetcode.com/problems/check-if-string-is-a-prefix-of-array/description/

impl Solution {
    pub fn is_prefix_string(s: String, words: Vec<String>) -> bool {
        let mut s = s.as_str();

        for word in words {
            if let Some(next_s) = s.strip_prefix(word.as_str()) {
                s = next_s;
            } else {
                return s.is_empty();
            }
        }

        s.is_empty()
    }
}
