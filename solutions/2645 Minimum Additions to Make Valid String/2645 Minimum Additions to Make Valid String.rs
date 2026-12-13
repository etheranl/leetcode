// @desc see:https://leetcode.com/problems/minimum-additions-to-make-valid-string/description/

impl Solution {
    pub fn add_minimum(word: String) -> i32 {
        let mut prev = b'c';
        let mut result = 0;

        for c in word.bytes() {
            let mut expected = prev + 1;

            if expected == b'd' {
                expected = b'a';
            }

            result += i32::from(c.checked_sub(expected).unwrap_or(c + 3 - expected));
            prev = c;
        }

        result += i32::from(b'c' - prev);

        result
    }
}
