// @desc see:https://leetcode.com/problems/minimum-non-zero-product-of-the-array-elements/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn mul(lhs: u64, rhs: u64) -> u64 {
        (lhs * rhs) % Self::MODULUS
    }

    /// Calculates `base.pow(2.pow(x) - 1) % Self::MODULUS`.
    fn exp(mut base: u64, x: u32) -> u64 {
        let mut result = 1;

        for _ in 0..x {
            result = Self::mul(result, base);
            base = Self::mul(base, base);
        }

        result
    }

    pub fn min_non_zero_product(p: i32) -> i32 {
        let p = p.cast_unsigned();
        let max = (1 << p) - 1;

        Self::mul(max % Self::MODULUS, Self::exp((max - 1) % Self::MODULUS, p - 1)) as _
    }
}
