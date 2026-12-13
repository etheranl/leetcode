// @desc see:https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/description/

use std::collections::HashSet;

impl Solution {
    fn parse_word(word: String) -> u32 {
        let mut result = 0;

        for c in word.into_bytes() {
            result |= 1 << (c - b'a');
        }

        result
    }

    pub fn word_count(start_words: Vec<String>, target_words: Vec<String>) -> i32 {
        let start_words = start_words.into_iter().map(Self::parse_word).collect::<HashSet<_>>();
        let mut result = 0;

        for word in target_words {
            let word = Self::parse_word(word);
            let mut bits = word;

            while bits != 0 {
                let bit = bits.isolate_lowest_one();

                if start_words.contains(&(word ^ bit)) {
                    result += 1;

                    break;
                }

                bits ^= bit;
            }
        }

        result
    }
}
