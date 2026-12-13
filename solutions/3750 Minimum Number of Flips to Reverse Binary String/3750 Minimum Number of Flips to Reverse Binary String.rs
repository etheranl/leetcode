// @desc see:https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/description/

impl Solution {
    pub fn minimum_flips(n: i32) -> i32 {
        let mut reversed = 0;
        let mut x = n;

        while x != 0 {
            reversed = (reversed << 1) | (x & 1);
            x >>= 1;
        }

        (n ^ reversed).count_ones().cast_signed()
    }
}
