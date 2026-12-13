// @desc see:https://leetcode.com/problems/weighted-word-mapping/description/

impl Solution {
    pub fn map_word_weights(words: Vec<String>, weights: Vec<i32>) -> String {
        let weights = <[_; 26]>::try_from(&*weights).unwrap();

        String::from_utf8(
            words
                .into_iter()
                .map(|word| {
                    b'a' + 25
                        - (word
                            .bytes()
                            .map(|c| weights[usize::from(c) - usize::from(b'a')])
                            .sum::<i32>()
                            .cast_unsigned()
                            % 26) as u8
                })
                .collect::<Vec<u8>>(),
        )
        .unwrap()
    }
}
