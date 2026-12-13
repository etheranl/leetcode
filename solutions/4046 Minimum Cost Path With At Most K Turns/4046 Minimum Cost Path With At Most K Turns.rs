// @desc see:https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/description/

impl Solution {
    pub fn min_cost(grid: Vec<Vec<i32>>, k: i32) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        const INF: i32 = 1_000_000_000;
        let mut dp = vec![INF; m * n];
        let mut ndp = vec![INF; m * n];
        dp[0] = grid[0][0];

        for _ in 0..=k {
            ndp.copy_from_slice(&dp);
            for i in 0..m {
                let row = &grid[i];
                let off = i * n;
                let mut mn = INF;
                for j in 0..n {
                    if mn != INF {
                        mn += row[j];
                    }
                    if dp[off + j] < mn {
                        mn = dp[off + j];
                    }
                    if mn < ndp[off + j] {
                        ndp[off + j] = mn;
                    }
                }
                mn = INF;
                for j in (0..n).rev() {
                    if mn != INF {
                        mn += row[j];
                    }
                    if dp[off + j] < mn {
                        mn = dp[off + j];
                    }
                    if mn < ndp[off + j] {
                        ndp[off + j] = mn;
                    }
                }
            }

            for j in 0..n {
                let mut mn = INF;
                for i in 0..m {
                    let idx = i * n + j;
                    if mn != INF {
                        mn += grid[i][j];
                    }
                    if dp[idx] < mn {
                        mn = dp[idx];
                    }
                    if mn < ndp[idx] {
                        ndp[idx] = mn;
                    }
                }
                mn = INF;
                for i in (0..m).rev() {
                    let idx = i * n + j;
                    if mn != INF {
                        mn += grid[i][j];
                    }
                    if dp[idx] < mn {
                        mn = dp[idx];
                    }
                    if mn < ndp[idx] {
                        ndp[idx] = mn;
                    }
                }
            }

            std::mem::swap(&mut dp, &mut ndp);
        }

        let ans = dp[m * n - 1];
        if ans == INF { -1 } else { ans }
    }
}
