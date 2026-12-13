// @desc see:https://leetcode.com/problems/count-valid-sequences/description/

use std::sync::OnceLock;

const MOD_4002: i64 = 1_000_000_007;
static FACT_INV: OnceLock<(Vec<i64>, Vec<i64>)> = OnceLock::new();

fn mod_pow_4002(mut a: i64, mut b: i64) -> i64 {
    let mut res = 1i64;
    while b > 0 {
        if b & 1 == 1 {
            res = res * a % MOD_4002;
        }
        a = a * a % MOD_4002;
        b >>= 1;
    }
    res
}

fn get_fact_inv() -> &'static (Vec<i64>, Vec<i64>) {
    FACT_INV.get_or_init(|| {
        const MX: usize = 500_001;
        let mut f = vec![1i64; MX];
        for i in 1..MX {
            f[i] = f[i - 1] * i as i64 % MOD_4002;
        }
        let mut g = vec![1i64; MX];
        g[MX - 1] = mod_pow_4002(f[MX - 1], MOD_4002 - 2);
        for i in (1..MX).rev() {
            g[i - 1] = g[i] * i as i64 % MOD_4002;
        }
        (f, g)
    })
}

impl Solution {
    pub fn count_valid_sequences(n: i32, k: i32) -> i32 {
        let (f, g) = get_fact_inv();
        let comb = |n: i32, k: i32| -> i64 {
            if k < 0 || k > n {
                return 0;
            }
            let (nu, ku) = (n as usize, k as usize);
            f[nu] * g[ku] % MOD_4002 * g[nu - ku] % MOD_4002
        };

        let mut ans = comb(n - 1, k - 1);
        if (n + k) % 2 == 0 {
            ans = (ans - comb((n + k) / 2 - 1, k - 1) + MOD_4002) % MOD_4002;
        }
        ans as i32
    }
}
