// @desc see:https://leetcode.com/problems/find-the-sum-of-the-power-of-all-subsequences/description/

impl Solution {
    pub fn sum_of_power(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let k = k as usize;
        let mut f = vec![0i64; k + 1];
        f[0] = 1;
        for &x in &nums {
            let x = x as usize;
            let mut nf = vec![0i64; k + 1];
            for j in 0..=k {
                nf[j] = (f[j] * 2) % MOD;
                if j >= x {
                    nf[j] = (nf[j] + f[j - x]) % MOD;
                }
            }
            f = nf;
        }
        f[k] as i32
    }
}
