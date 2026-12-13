// @desc see:https://leetcode.com/problems/reverse-string-prefix/description/

impl Solution {
    pub fn reverse_prefix(s: String, k: i32) -> String {
        let mut s = s.into_bytes();

        s[..k.cast_unsigned() as usize].reverse();

        String::from_utf8(s).unwrap()
    }
}
