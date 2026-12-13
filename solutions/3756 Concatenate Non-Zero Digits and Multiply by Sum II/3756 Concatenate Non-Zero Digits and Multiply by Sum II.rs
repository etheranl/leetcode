// @desc see:https://leetcode.com/problems/concatenate-non-zero-digits-and-multiply-by-sum-ii/description/

impl Solution {
    pub fn sum_and_multiply(s: String, queries: Vec<Vec<i32>>) -> Vec<i32> {
        const MOD: i64 = 1_000_000_007;
        let bytes = s.as_bytes();
        let n = bytes.len();

        let mut pow10 = vec![1i64; n + 1];
        for i in 1..=n {
            pow10[i] = pow10[i - 1] * 10 % MOD;
        }

        let mut sum_d = vec![0i64; n + 1];
        let mut cnt_n0 = vec![0usize; n + 1];
        let mut p = vec![0i64; n + 1];

        for i in 1..=n {
            let d = (bytes[i - 1] - b'0') as i64;
            sum_d[i] = sum_d[i - 1] + d;
            cnt_n0[i] = cnt_n0[i - 1];
            if d > 0 {
                cnt_n0[i] += 1;
                p[i] = (p[i - 1] * 10 + d) % MOD;
            } else {
                p[i] = p[i - 1];
            }
        }

        queries
            .into_iter()
            .map(|q| {
                let l = q[0] as usize;
                let r = q[1] as usize;
                let n0 = cnt_n0[r + 1] - cnt_n0[l];
                let sd = sum_d[r + 1] - sum_d[l];
                let x = (p[r + 1] - p[l] * pow10[n0] % MOD + MOD) % MOD;
                ((x * sd) % MOD) as i32
            })
            .collect()
    }
}
