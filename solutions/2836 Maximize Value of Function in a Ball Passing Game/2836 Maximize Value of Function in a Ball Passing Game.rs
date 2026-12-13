// @desc see:https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/description/

impl Solution {
    pub fn get_max_function_value(receiver: Vec<i32>, k: i64) -> i64 {
        let n = receiver.len();
        let m = (64 - k.leading_zeros()).max(1) as usize;
        let mut f = vec![vec![0usize; m]; n];
        let mut g = vec![vec![0i64; m]; n];
        for i in 0..n {
            f[i][0] = receiver[i] as usize;
            g[i][0] = i as i64;
        }
        for j in 1..m {
            for i in 0..n {
                let mid = f[i][j - 1];
                f[i][j] = f[mid][j - 1];
                g[i][j] = g[i][j - 1] + g[mid][j - 1];
            }
        }
        let mut ans = 0i64;
        for i in 0..n {
            let mut p = i;
            let mut t = 0i64;
            for j in 0..m {
                if (k >> j) & 1 == 1 {
                    t += g[p][j];
                    p = f[p][j];
                }
            }
            ans = ans.max(t + p as i64);
        }
        ans
    }
}
