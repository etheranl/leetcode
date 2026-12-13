// @desc see:https://leetcode.com/problems/smallest-divisible-digit-product-i/description/

use std::num::NonZero;

impl Solution {
    pub fn smallest_number(n: i32, t: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let t = NonZero::new(t.cast_unsigned()).unwrap();

        while {
            let mut product = 1;
            let mut x = n;

            while x != 0 {
                product *= x % 10;
                x /= 10;
            }

            product % t != 0
        } {
            n += 1;
        }

        n.cast_signed()
    }
}
