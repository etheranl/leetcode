// @desc see:https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/description/

impl Solution {
    pub fn append_characters(s: String, t: String) -> i32 {
        let mut s_iter = s.bytes();
        let mut t_iter = t.bytes();

        while let Some(expected) = t_iter.next() {
            if s_iter.all(|actual| actual != expected) {
                return (t_iter.count() + 1) as _;
            }
        }

        0
    }
}
