// @desc see:https://leetcode.com/problems/count-k-subsequences-of-a-string-with-maximum-beauty/description/

impl Solution {
    pub fn count_k_subsequences_with_max_beauty(s: String, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;

        fn qpow(mut a: i64, mut n: i64) -> i64 {
            let mut ans = 1i64;
            a %= MOD;
            while n > 0 {
                if n & 1 == 1 {
                    ans = ans * a % MOD;
                }
                a = a * a % MOD;
                n >>= 1;
            }
            ans
        }

        let mut f = [0i64; 26];
        let mut cnt = 0;
        for b in s.bytes() {
            let idx = (b - b'a') as usize;
            if f[idx] == 0 {
                cnt += 1;
            }
            f[idx] += 1;
        }
        if cnt < k {
            return 0;
        }
        let mut vs: Vec<i64> = f.into_iter().filter(|&x| x > 0).collect();
        vs.sort_unstable_by(|a, b| b.cmp(a));

        let mut k = k as usize;
        let val = vs[k - 1];
        let x = vs.iter().filter(|&&v| v == val).count();
        let mut ans = 1i64;
        for &v in &vs {
            if v == val {
                break;
            }
            k -= 1;
            ans = ans * v % MOD;
        }

        let mut c = vec![vec![0i64; x + 1]; x + 1];
        for i in 0..=x {
            c[i][0] = 1;
            for j in 1..=i {
                c[i][j] = (c[i - 1][j - 1] + c[i - 1][j]) % MOD;
            }
        }
        ans = (ans * c[x][k] % MOD) * qpow(val, k as i64) % MOD;
        ans as i32
    }
}
