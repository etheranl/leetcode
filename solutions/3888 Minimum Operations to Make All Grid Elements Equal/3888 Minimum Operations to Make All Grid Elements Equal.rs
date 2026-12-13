// @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-grid-elements-equal/description/

impl Solution {
    pub fn min_operations(grid: Vec<Vec<i32>>, k: i32) -> i64 {
        let m = grid.len();
        let n = grid[0].len();
        let k = k as usize;
        let max_val = grid
            .iter()
            .flat_map(|r| r.iter())
            .copied()
            .max()
            .unwrap() as i64;

        let check = |target: i64| -> Option<i64> {
            let mut diff = vec![vec![0i64; n + 2]; m + 2];
            let mut total_ops = 0i64;
            for i in 1..=m {
                for j in 1..=n {
                    diff[i][j] += diff[i - 1][j] + diff[i][j - 1] - diff[i - 1][j - 1];
                    let cur_val = grid[i - 1][j - 1] as i64 + diff[i][j];
                    if cur_val > target {
                        return None;
                    }
                    if cur_val < target {
                        if i + k - 1 > m || j + k - 1 > n {
                            return None;
                        }
                        let needed = target - cur_val;
                        total_ops += needed;
                        diff[i][j] += needed;
                        diff[i + k][j] -= needed;
                        diff[i][j + k] -= needed;
                        diff[i + k][j + k] += needed;
                    }
                }
            }
            Some(total_ops)
        };

        for t in max_val..=max_val + 1 {
            if let Some(res) = check(t) {
                return res;
            }
        }
        -1
    }
}
