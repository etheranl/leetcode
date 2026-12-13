// @desc see:https://leetcode.com/problems/count-valid-substrings-i/description/

impl Solution {
    pub fn count_valid_substrings(s: String) -> i64 {
        let mut expected = b'a';
        let mut length = 0;
        let mut result = 0;

        for c in s.bytes() {
            'block: {
                if c == expected {
                    if c == b'c' {
                        expected = b'a';
                        length = 2;

                        break 'block;
                    }

                    expected += 1;
                } else {
                    expected = if c == b'a' { b'b' } else { b'a' };
                }

                length += 1;
            }

            result += length;
        }

        result
    }
}
