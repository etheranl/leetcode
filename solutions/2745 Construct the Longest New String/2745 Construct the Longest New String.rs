// @desc see:https://leetcode.com/problems/construct-the-longest-new-string/description/

use std::cmp::Ordering;

impl Solution {
    pub fn longest_string(x: i32, y: i32, z: i32) -> i32 {
        let x = x.cast_unsigned();
        let y = y.cast_unsigned();
        let z = z.cast_unsigned();

        let k = match x.cmp(&y) {
            Ordering::Less => x * 4 + 2,
            Ordering::Equal => x * 4,
            Ordering::Greater => y * 4 + 2,
        };

        (k + z * 2).cast_signed()
    }
}
