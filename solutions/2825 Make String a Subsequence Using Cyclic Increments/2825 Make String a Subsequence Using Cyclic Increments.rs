// @desc see:https://leetcode.com/problems/make-string-a-subsequence-using-cyclic-increments/description/

impl Solution {
    pub fn can_make_subsequence(str1: String, str2: String) -> bool {
        let mut iter = str1.bytes();

        str2.bytes()
            .all(|x| iter.any(|y| matches!(x.wrapping_sub(y), 0 | 1 | 231)))
    }
}
