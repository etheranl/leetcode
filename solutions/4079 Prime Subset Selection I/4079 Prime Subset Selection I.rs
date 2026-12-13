// @desc see:https://leetcode.com/problems/prime-subset-selection-i/description/

use std::sync::OnceLock;

impl Solution {
    pub fn max_primes(n: i32, mut s: i32) -> Vec<i32> {
        static PRIMES: OnceLock<Vec<i32>> = OnceLock::new();
        let primes = PRIMES.get_or_init(|| {
            const MX: usize = 1_000_000;
            let mut is_prime = vec![true; MX + 1];
            let mut ps = Vec::new();
            for i in 2..=MX {
                if is_prime[i] {
                    ps.push(i as i32);
                    if i <= MX / i {
                        let mut j = i * i;
                        while j <= MX {
                            is_prime[j] = false;
                            j += i;
                        }
                    }
                }
            }
            ps
        });

        let mut ans = Vec::new();
        for &p in primes {
            if p > n || p > s {
                break;
            }
            ans.push(p);
            s -= p;
        }
        ans
    }
}
