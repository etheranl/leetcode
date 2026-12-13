// @desc see:https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/description/

use std::iter;

impl Solution {
    pub fn get_smallest_string(n: i32, k: i32) -> String {
        let n = n.cast_unsigned();
        let k = k.cast_unsigned();
        let a_count = (26 * n - k) / 25;
        let mut result = Vec::with_capacity(n as _);

        result.extend(iter::repeat_n(b'a', a_count as _));

        if a_count < n {
            let z_count = n - a_count - 1;
            let x = k - a_count - 26 * z_count;

            result.push(b'a' - 1 + (x as u8));
            result.extend(iter::repeat_n(b'z', z_count as _));
        }

        String::from_utf8(result).unwrap()
    }
}
