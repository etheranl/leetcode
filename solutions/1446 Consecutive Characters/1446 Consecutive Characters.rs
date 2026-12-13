// @desc see:https://leetcode.com/problems/consecutive-characters/description/

impl Solution {
    pub fn max_power(s: String) -> i32 {
        let mut result = 0;
        let mut length = 0;
        let mut prev = 0;

        for c in s.into_bytes() {
            if c == prev {
                length += 1;
            } else {
                length = 1;
                prev = c;
            }

            result = result.max(length);
        }

        result
    }
}
