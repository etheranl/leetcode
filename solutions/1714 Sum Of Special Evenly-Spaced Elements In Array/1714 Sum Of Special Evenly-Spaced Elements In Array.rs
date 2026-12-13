// @desc see:https://leetcode.com/problems/sum-of-special-evenly-spaced-elements-in-array/description/

impl Solution {
    pub fn solve(nums: Vec<i32>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        const MOD: i64 = 1_000_000_007;
        let n = nums.len();
        let m = (n as f64).sqrt() as usize;
        let mut suf = vec![vec![0i64; n + 1]; m + 1];
        for step in 1..=m {
            for j in (0..n).rev() {
                suf[step][j] = (suf[step][(j + step).min(n)] + nums[j] as i64) % MOD;
            }
        }
        queries
            .into_iter()
            .map(|q| {
                let x = q[0] as usize;
                let y = q[1] as usize;
                if y <= m {
                    suf[y][x] as i32
                } else {
                    let mut s = 0i64;
                    let mut i = x;
                    while i < n {
                        s = (s + nums[i] as i64) % MOD;
                        i += y;
                    }
                    s as i32
                }
            })
            .collect()
    }
}
