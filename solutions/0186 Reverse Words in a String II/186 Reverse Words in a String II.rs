// @desc see:https://leetcode.com/problems/reverse-words-in-a-string-ii/description/

impl Solution {
    pub fn reverse_words(s: &mut Vec<char>) {
        s.reverse();
        for word in s.split_mut(|&c| c == ' ') {
            word.reverse();
        }
    }
}
