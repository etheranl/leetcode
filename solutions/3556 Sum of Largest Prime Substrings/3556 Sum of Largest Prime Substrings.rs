// @desc see:https://leetcode.com/problems/sum-of-largest-prime-substrings/description/

use std::collections::BTreeSet;

impl Solution {
    pub fn sum_of_largest_primes(s: String) -> i64 {
        fn is_prime(x: i64) -> bool {
            if x < 2 {
                return false;
            }
            if x == 2 {
                return true;
            }
            if x % 2 == 0 {
                return false;
            }
            let mut i = 3i64;
            while i * i <= x {
                if x % i == 0 {
                    return false;
                }
                i += 2;
            }
            true
        }

        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut primes = BTreeSet::new();

        for i in 0..n {
            let mut x = 0i64;
            for j in i..n {
                x = x * 10 + (bytes[j] - b'0') as i64;
                if is_prime(x) {
                    primes.insert(x);
                }
            }
        }

        primes.iter().rev().take(3).sum()
    }
}
