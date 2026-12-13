// @desc see:https://leetcode.com/problems/count-substrings-starting-and-ending-with-given-character/description/

impl Solution {
    pub fn count_substrings(s: String, c: char) -> i64 {
        let c = c as u8;
        let count = u64::from(s.bytes().fold(0, |sum, x| sum + u32::from(x == c)));

        (count * (count + 1) / 2).cast_signed()
    }
}
