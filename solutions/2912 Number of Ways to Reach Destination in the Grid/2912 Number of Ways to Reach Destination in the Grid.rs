// @desc see:https://leetcode.com/problems/number-of-ways-to-reach-destination-in-the-grid/description/

impl Solution {
    pub fn number_of_ways(n: i32, m: i32, k: i32, source: Vec<i32>, dest: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let n = n as i64;
        let m = m as i64;
        let mut f = [1i64, 0, 0, 0];
        for _ in 0..k {
            let mut g = [0i64; 4];
            g[0] = ((n - 1) * f[1] + (m - 1) * f[2]) % MOD;
            g[1] = (f[0] + (n - 2) * f[1] + (m - 1) * f[3]) % MOD;
            g[2] = (f[0] + (m - 2) * f[2] + (n - 1) * f[3]) % MOD;
            g[3] = (f[1] + f[2] + (n - 2) * f[3] + (m - 2) * f[3]) % MOD;
            f = g;
        }
        let ans = if source[0] == dest[0] {
            if source[1] == dest[1] {
                f[0]
            } else {
                f[2]
            }
        } else if source[1] == dest[1] {
            f[1]
        } else {
            f[3]
        };
        ans as i32
    }
}
