// @desc see:https://leetcode.com/problems/super-pow/description/

impl Solution {
    fn pow_mod(base: u32, exponent: u32, modulus: u32) -> u32 {
        let mut result = 1;

        for i in (0..32 - exponent.leading_zeros()).rev() {
            if exponent & (1 << i) == 0 {
                result = (result * result) % modulus;
            } else {
                result = (result * result * base) % modulus;
            }
        }

        result
    }

    pub fn super_pow(a: i32, b: Vec<i32>) -> i32 {
        const M: u32 = 1337;

        let a = a.cast_unsigned() % M;
        let mut result = 1;

        for digit in b {
            result = (Self::pow_mod(result, 10, M) * Self::pow_mod(a, digit.cast_unsigned(), M)) % M;
        }

        result as _
    }
}
