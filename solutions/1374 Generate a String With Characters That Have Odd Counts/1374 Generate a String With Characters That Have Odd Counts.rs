// @desc see:https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/

use std::iter;

impl Solution {
    pub fn generate_the_string(n: i32) -> String {
        let n = n as usize;
        let mut result = String::with_capacity(n);

        if n.is_multiple_of(2) {
            result.extend(iter::repeat_n('a', n - 1));
            result.push('b');
        } else {
            result.extend(iter::repeat_n('a', n));
        }

        result
    }
}
