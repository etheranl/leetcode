// @desc see:https://leetcode.com/problems/check-if-two-string-arrays-are-equivalent/description/

impl Solution {
    pub fn array_strings_are_equal(word1: Vec<String>, word2: Vec<String>) -> bool {
        word1.join("") == word2.join("")
    }
}
