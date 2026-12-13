// @desc see:https://leetcode.com/problems/three-divisors/description/

impl Solution {
    fn is_prime(n: u32) -> bool {
        let middle = n.isqrt();

        // (2..=middle).all(|x| n % x != 0).

        for x in 2..=middle {
            if n.is_multiple_of(x) {
                return false;
            }
        }

        true
    }

    pub fn is_three(n: i32) -> bool {
        let n = n.cast_unsigned();

        n > 3 && {
            let middle = n.isqrt();

            middle * middle == n && Self::is_prime(middle)
        }
    }
}
