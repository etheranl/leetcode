// @desc see:https://leetcode.com/problems/trim-trailing-vowels/description/

impl Solution {
    pub fn trim_trailing_vowels(s: String) -> String {
        let mut s = s;
        let n = s.trim_end_matches(['a', 'e', 'i', 'o', 'u']).len();

        s.truncate(n);

        s
    }
}
