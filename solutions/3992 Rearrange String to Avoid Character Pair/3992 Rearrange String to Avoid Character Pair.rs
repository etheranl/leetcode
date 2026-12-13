// @desc see:https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/description/

impl Solution {
    pub fn rearrange_string(s: String, x: char, y: char) -> String {
        let mut s = s.into_bytes();
        let x = x as u8;
        let y = y as u8;
        let mut iter = s.iter_mut();

        while let Some(left) = iter.find(|c| **c == x) {
            if let Some(right) = iter.rfind(|c| **c == y) {
                *left = y;
                *right = x;
            } else {
                break;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
