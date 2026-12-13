// @desc see:https://leetcode.com/problems/print-words-vertically/description/

use std::iter;

impl Solution {
    pub fn print_vertically(s: String) -> Vec<String> {
        let mut result = Vec::new();

        for (i, word) in s.split(' ').enumerate() {
            result.extend(iter::repeat_with(String::new).take(word.len().saturating_sub(result.len())));

            for (row, c) in result.iter_mut().zip(word.bytes()) {
                row.extend(iter::repeat_n(' ', i.saturating_sub(row.len())));
                row.push(char::from(c));
            }
        }

        result
    }
}
