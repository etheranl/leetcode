// @desc see:https://leetcode.com/problems/number-of-stable-subsequences/description/

impl Solution {
    pub fn count_stable_subsequences(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut f = [[0i64; 2]; 2];
        for x in nums {
            let p = (x & 1) as usize;
            f[p][1] = (f[p][1] + f[p][0]) % MOD;
            f[p][0] = (f[p][0] + f[p ^ 1][0] + f[p ^ 1][1] + 1) % MOD;
        }
        ((f[0][0] + f[0][1] + f[1][0] + f[1][1]) % MOD) as i32
    }
}
