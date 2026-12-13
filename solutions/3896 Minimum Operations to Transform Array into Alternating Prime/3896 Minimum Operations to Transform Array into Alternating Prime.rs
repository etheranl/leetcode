// @desc see:https://leetcode.com/problems/minimum-operations-to-transform-array-into-alternating-prime/description/

use std::sync::OnceLock;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        static SIEVE: OnceLock<(Vec<bool>, Vec<i32>)> = OnceLock::new();
        let (is_prime, primes) = SIEVE.get_or_init(|| {
            const MX: usize = 200_000;
            let mut p = vec![true; MX + 1];
            p[0] = false;
            p[1] = false;
            let mut i = 2;
            while i * i <= MX {
                if p[i] {
                    for j in (i * i..=MX).step_by(i) {
                        p[j] = false;
                    }
                }
                i += 1;
            }
            let pr: Vec<i32> = (2..=MX).filter(|&x| p[x]).map(|x| x as i32).collect();
            (p, pr)
        });

        let mut ans = 0;
        for (i, &x) in nums.iter().enumerate() {
            if i % 2 == 0 {
                let j = primes.partition_point(|&p| p < x);
                ans += primes[j] - x;
            } else if x >= 0 && (x as usize) < is_prime.len() && is_prime[x as usize] {
                if x == 2 {
                    ans += 2;
                } else {
                    ans += 1;
                }
            }
        }
        ans
    }
}
