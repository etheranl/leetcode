// @desc see:https://leetcode.com/problems/bitwise-and-of-numbers-range/description/

impl Solution {
    pub fn range_bitwise_and(m: i32, n: i32) -> i32 {
        let (mut m, mut n) = (m, n);
        let mut i = 0;

        while m != n {
            m >>= 1;
            n >>= 1;
            i += 1;
        }

        m << i
    }
}
