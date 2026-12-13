// @desc see:https://leetcode.com/problems/split-a-string-in-balanced-strings/description/

impl Solution {
    pub fn balanced_string_split(s: String) -> i32 {
        let mut result = 0;
        let mut sum = 0;

        for c in s.bytes() {
            if c == b'L' {
                sum -= 1;
            } else {
                sum += 1;
            }

            if sum == 0 {
                result += 1;
            }
        }

        result
    }
}
