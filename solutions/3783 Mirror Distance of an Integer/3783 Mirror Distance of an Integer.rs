// @desc see:https://leetcode.com/problems/mirror-distance-of-an-integer/description/

impl Solution {
    pub fn mirror_distance(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut x = n;
        let mut reversed = 0;

        while x != 0 {
            let digit = x % 10;

            x /= 10;
            reversed = reversed * 10 + digit;
        }

        reversed.abs_diff(n).cast_signed()
    }
}
