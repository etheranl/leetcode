// @desc see:https://leetcode.com/problems/find-special-substring-of-length-k/description/

impl Solution {
    pub fn has_special_substring(s: String, k: i32) -> bool {
        let mut prev = 0;
        let mut length = 0;

        for c in s.bytes() {
            if c == prev {
                length += 1;
            } else if length == k {
                return true;
            } else {
                prev = c;
                length = 1;
            }
        }

        length == k
    }
}
