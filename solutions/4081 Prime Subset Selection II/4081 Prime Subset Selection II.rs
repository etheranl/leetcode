// @desc see:https://leetcode.com/problems/prime-subset-selection-ii/description/

use std::sync::OnceLock;

impl Solution {
    pub fn max_prime_subset(n: i32, s: i32) -> Vec<i32> {
        static PRIMES: OnceLock<Vec<i32>> = OnceLock::new();
        let primes = PRIMES.get_or_init(|| {
            const MX: usize = 1001;
            let mut np = [false; MX];
            let mut ps = Vec::new();
            for i in 2..MX {
                if !np[i] {
                    ps.push(i as i32);
                    let mut j = i * i;
                    while j < MX {
                        np[j] = true;
                        j += i;
                    }
                }
            }
            ps
        });

        let m = primes.partition_point(|&p| p <= n);
        let s = s as usize;
        const INF: i32 = i32::MAX / 2;

        let mut f = vec![vec![INF; s + 1]; m + 1];
        f[m][0] = 0;

        for i in (0..m).rev() {
            let x = primes[i] as usize;
            for j in 0..=s {
                if j < x {
                    f[i][j] = f[i + 1][j];
                } else {
                    f[i][j] = f[i + 1][j].min(f[i + 1][j - x] + 1);
                }
            }
        }

        let mut j = s;
        while j > 0 && f[0][j] == INF {
            j -= 1;
        }

        let mut ans = Vec::new();
        let mut i = 0;
        while j > 0 {
            let x = primes[i] as usize;
            if j >= x && f[i + 1][j - x] + 1 <= f[i + 1][j] {
                ans.push(primes[i]);
                j -= x;
            }
            i += 1;
        }

        ans
    }
}
