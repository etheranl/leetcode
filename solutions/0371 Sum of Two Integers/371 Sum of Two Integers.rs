// @desc see:https://leetcode.com/problems/sum-of-two-integers/description/

impl Solution {
    pub fn get_sum(a: i32, b: i32) -> i32 {
        let (mut a, mut b) = (a, b);

        while b != 0 {
            let sum = a ^ b;
            let carry = (a & b) << 1;

            a = sum;
            b = carry;
        }

        a
    }
}
