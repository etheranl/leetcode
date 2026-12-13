// @desc see:https://leetcode.com/problems/find-sum-of-array-product-of-magical-sequences/description/

impl Solution {
    pub fn magical_sum(m: i32, k: i32, nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        const N: usize = 31;

        fn qpow(mut a: i64, mut k: i64) -> i64 {
            let mut res = 1i64;
            a %= MOD;
            while k > 0 {
                if k & 1 == 1 {
                    res = res * a % MOD;
                }
                a = a * a % MOD;
                k >>= 1;
            }
            res
        }

        let mut fact = [1i64; N];
        let mut inv_fact = [1i64; N];
        for i in 1..N {
            fact[i] = fact[i - 1] * (i as i64) % MOD;
            inv_fact[i] = qpow(fact[i], MOD - 2);
        }

        let comb = |mm: usize, nn: usize| -> i64 {
            if nn > mm {
                0
            } else {
                fact[mm] * inv_fact[nn] % MOD * inv_fact[mm - nn] % MOD
            }
        };

        let n = nums.len();
        let mu = m as usize;
        let ku = k as usize;

        let mut pows = vec![vec![1i64; mu + 1]; n];
        for i in 0..n {
            let base = nums[i] as i64 % MOD;
            for t in 1..=mu {
                pows[i][t] = pows[i][t - 1] * base % MOD;
            }
        }

        let mut dp = vec![vec![vec![vec![-1i64; N]; ku + 1]; mu + 1]; n + 1];

        #[allow(clippy::too_many_arguments)]
        fn dfs(
            i: usize,
            j: usize,
            k_rem: i32,
            st: usize,
            n: usize,
            pows: &[Vec<i64>],
            comb: &dyn Fn(usize, usize) -> i64,
            dp: &mut [Vec<Vec<Vec<i64>>>],
        ) -> i64 {
            if k_rem < 0 || (i == n && j > 0) {
                return 0;
            }
            if i == n {
                return if k_rem == st.count_ones() as i32 {
                    1
                } else {
                    0
                };
            }
            let ku = k_rem as usize;
            if dp[i][j][ku][st] != -1 {
                return dp[i][j][ku][st];
            }
            let mut res = 0i64;
            for t in 0..=j {
                let nt = t + st;
                let nk = k_rem - ((nt & 1) as i32);
                let tmp = comb(j, t) * pows[i][t] % MOD
                    * dfs(i + 1, j - t, nk, nt >> 1, n, pows, comb, dp)
                    % MOD;
                res = (res + tmp) % MOD;
            }
            dp[i][j][ku][st] = res;
            res
        }

        dfs(0, mu, k, 0, n, &pows, &comb, &mut dp) as i32
    }
}
