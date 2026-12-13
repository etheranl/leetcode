// @desc see:https://leetcode.com/problems/largest-prime-from-consecutive-prime-sum/description/

impl Solution {
    pub fn largest_prime(n: i32) -> i32 {
        use std::sync::OnceLock;
        static CONSEC_PRIMES: OnceLock<Vec<i32>> = OnceLock::new();
        let s = CONSEC_PRIMES.get_or_init(|| {
            const MX: usize = 500_000;
            let mut is_prime = vec![true; MX + 1];
            is_prime[0] = false;
            is_prime[1] = false;
            let mut primes = Vec::new();
            for i in 2..=MX {
                if is_prime[i] {
                    primes.push(i);
                    if i * i <= MX {
                        let mut j = i * i;
                        while j <= MX {
                            is_prime[j] = false;
                            j += i;
                        }
                    }
                }
            }
            let mut res = vec![0i32];
            let mut t = 0usize;
            for p in primes {
                t += p;
                if t > MX {
                    break;
                }
                if is_prime[t] {
                    res.push(t as i32);
                }
            }
            res
        });

        let idx = s.partition_point(|&x| x <= n);
        s[idx - 1]
    }
}
