// @desc see:https://leetcode.com/problems/minimum-number-of-primes-to-sum-to-target/description/

impl Solution {
    pub fn min_number_of_primes(n: i32, m: i32) -> i32 {
        let n = n as usize;
        let m = m as usize;
        let mut primes = Vec::with_capacity(m);
        let mut x = 2usize;
        while primes.len() < m {
            let mut is_prime = true;
            for &p in &primes {
                if p * p > x {
                    break;
                }
                if x % p == 0 {
                    is_prime = false;
                    break;
                }
            }
            if is_prime {
                primes.push(x);
            }
            x += 1;
        }

        const INF: i32 = 1_000_000_000;
        let mut f = vec![INF; n + 1];
        f[0] = 0;

        for &p in &primes {
            for i in p..=n {
                if f[i - p] < INF && f[i - p] + 1 < f[i] {
                    f[i] = f[i - p] + 1;
                }
            }
        }

        if f[n] < INF { f[n] } else { -1 }
    }
}
