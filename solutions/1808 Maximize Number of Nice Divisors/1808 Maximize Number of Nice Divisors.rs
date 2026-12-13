// @desc see:https://leetcode.com/problems/maximize-number-of-nice-divisors/description/

impl Solution {
    const MODULUS: u64 = 1_000_000_007;

    fn exp_mod(mut base: u64, mut exponent: u64) -> u64 {
        let mut result = 1;

        while exponent != 0 {
            if exponent & 1 != 0 {
                result = (result * base) % Self::MODULUS;
            }

            base = (base * base) % Self::MODULUS;
            exponent >>= 1;
        }

        result
    }

    pub fn max_nice_divisors(prime_factors: i32) -> i32 {
        let prime_factors = prime_factors.cast_unsigned();

        (if prime_factors < 5 {
            prime_factors
        } else {
            let prime_factors_div_3 = u64::from(prime_factors / 3);

            (match prime_factors % 3 {
                0 => Self::exp_mod(3, prime_factors_div_3),
                1 => (Self::exp_mod(3, prime_factors_div_3 - 1) * 4) % Self::MODULUS,
                _ => (Self::exp_mod(3, prime_factors_div_3) * 2) % Self::MODULUS,
            }) as _
        }) as _
    }
}
