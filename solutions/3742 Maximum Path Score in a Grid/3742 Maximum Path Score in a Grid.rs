// @desc see:https://leetcode.com/problems/maximum-path-score-in-a-grid/description/

impl Solution {
    pub fn max_path_score(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let k = k as usize;
        let stride = k + 1;
        const NEG_INF: i32 = i32::MIN / 2;

        let mut dp = vec![NEG_INF; n * stride];
        let mut ndp = vec![NEG_INF; n * stride];

        for i in 0..m {
            ndp.fill(NEG_INF);
            for j in 0..n {
                if i == 0 && j == 0 {
                    ndp[0] = 0;
                    continue;
                }
                let v = grid[i][j];
                let cost = usize::from(v != 0);
                let base = j * stride;
                for t in cost..=k {
                    let mut best = NEG_INF;
                    if i > 0 {
                        best = best.max(dp[base + t - cost]);
                    }
                    if j > 0 {
                        best = best.max(ndp[(j - 1) * stride + t - cost]);
                    }
                    if best > NEG_INF / 2 {
                        ndp[base + t] = best + v;
                    }
                }
            }
            std::mem::swap(&mut dp, &mut ndp);
        }

        let ans = *dp[(n - 1) * stride..n * stride].iter().max().unwrap();
        if ans < 0 { -1 } else { ans }
    }
}
