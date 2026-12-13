// @desc see:https://leetcode.com/problems/select-cells-in-grid-with-maximum-score/description/

impl Solution {
    pub fn max_score(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let mut mx = 0usize;
        let mut has = [[false; 11]; 101];
        for (i, row) in grid.iter().enumerate() {
            for &x in row {
                let v = x as usize;
                has[v][i] = true;
                mx = mx.max(v);
            }
        }

        let full = 1usize << m;
        let mut f = vec![vec![0i32; full]; mx + 1];
        for i in 1..=mx {
            for j in 0..full {
                let mut best = f[i - 1][j];
                for k in 0..m {
                    if has[i][k] && ((j >> k) & 1) == 1 {
                        best = best.max(f[i - 1][j ^ (1 << k)] + i as i32);
                    }
                }
                f[i][j] = best;
            }
        }
        f[mx][full - 1]
    }
}
