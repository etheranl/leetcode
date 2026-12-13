// @desc see:https://leetcode.com/problems/maximum-palindromes-after-operations/description/

impl Solution {
    pub fn max_palindromes_after_operations(words: Vec<String>) -> i32 {
        let mut counts = [0_u32; 26];

        let mut word_lengths = words
            .into_iter()
            .map(|word| {
                for c in word.bytes() {
                    counts[usize::from(c) - usize::from(b'a')] += 1;
                }

                word.len() as u16
            })
            .collect::<Vec<_>>();

        let mut even_pairs = 0;

        for count in counts {
            even_pairs += (count / 2) as u16;
        }

        word_lengths.sort_unstable();

        word_lengths
            .iter()
            .take_while(|&&length| {
                let required_even_pairs = length / 2;

                if even_pairs < required_even_pairs {
                    false
                } else {
                    even_pairs -= required_even_pairs;

                    true
                }
            })
            .count() as _
    }
}
