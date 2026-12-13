// @desc see:https://leetcode.com/problems/count-binary-palindromic-numbers/description/

impl Solution {
    pub fn count_binary_palindromes(n: i64) -> i32 {
        if n == 0 {
            return 1;
        }
        let m = (64 - n.leading_zeros()) as usize;
        let k = (m - 1) / 2;

        let mut ans = (2i64 << k) - 1;
        if m % 2 == 0 {
            ans += 1i64 << k;
        }

        let half = m / 2;
        let left = n >> half;
        ans += left - (1i64 << k);

        let right = if half == 0 {
            0
        } else {
            ((left >> (m % 2)) as u64).reverse_bits() >> (64 - half)
        };
        if ((left << half) | (right as i64)) <= n {
            ans += 1;
        }
        ans as i32
    }
}
