// @desc see:https://leetcode.com/problems/split-strings-by-separator/description/

impl Solution {
    pub fn split_words_by_separator(words: Vec<String>, separator: char) -> Vec<String> {
        let mut result = Vec::new();

        for word in words {
            result.extend(
                word.split(separator)
                    .filter(|&word| !word.is_empty())
                    .map(str::to_string),
            );
        }

        result
    }
}
