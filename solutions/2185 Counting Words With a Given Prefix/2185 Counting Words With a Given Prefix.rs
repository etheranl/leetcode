// @desc see:https://leetcode.com/problems/counting-words-with-a-given-prefix/description/

impl Solution {
    pub fn prefix_count(words: Vec<String>, pref: String) -> i32 {
        words.iter().filter(|s| s.starts_with(&pref)).count() as i32
    }
}
