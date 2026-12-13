// @desc see:https://leetcode.com/problems/reverse-string-ii/description/

impl Solution {
    pub fn reverse_str(s: String, k: i32) -> String {
        let mut s = s.into_bytes();

        s.chunks_mut(k as usize).step_by(2).for_each(<[_]>::reverse);

        String::from_utf8(s).unwrap()
    }
}
