// @desc see:https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/

impl Solution {
    fn count_chars(s: &str) -> [u16; 26] {
        let mut result = [0; 26];

        for c in s.bytes() {
            result[usize::from(c) - usize::from(b'a')] += 1;
        }

        result
    }

    pub fn count_characters(words: Vec<String>, chars: String) -> i32 {
        let chars = Self::count_chars(&chars);
        let mut result = 0;

        'outer: for word in &words {
            let mut available = chars;

            for c in word.bytes() {
                let count = &mut available[usize::from(c) - usize::from(b'a')];

                if *count == 0 {
                    continue 'outer;
                }

                *count -= 1;
            }

            result += word.len();
        }

        result as _
    }
}
