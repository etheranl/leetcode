// @desc see:https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/description/

impl Solution {
    pub fn number_of_ways(n: i32, x: i32, y: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as usize;
        let x = x as usize;
        let y = y as i64;

        let mut f = vec![vec![0i64; x + 1]; n + 1];
        f[0][0] = 1;
        for i in 1..=n {
            for j in 1..=x {
                f[i][j] = (f[i - 1][j] * j as i64 % MOD
                    + f[i - 1][j - 1] * (x - (j - 1)) as i64 % MOD)
                    % MOD;
            }
        }

        let mut ans = 0i64;
        let mut p = 1i64;
        for j in 1..=x {
            p = p * y % MOD;
            ans = (ans + f[n][j] * p % MOD) % MOD;
        }
        ans as i32
    }
}
