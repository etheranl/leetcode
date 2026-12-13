// @desc see:https://leetcode.com/problems/check-divisibility-by-digit-sum-and-product/description/

impl Solution {
    pub fn check_divisibility(n: i32) -> bool {
        let n = n.cast_unsigned();
        let mut sum = 0;
        let mut product = 1;
        let mut x = n;

        loop {
            let digit = x % 10;

            x /= 10;

            sum += digit;
            product *= digit;

            if x == 0 {
                break;
            }
        }

        n.is_multiple_of(sum + product)
    }
}
