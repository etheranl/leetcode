// @desc see:https://leetcode.com/problems/equal-sum-grid-partition-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn can_partition_grid(grid: Vec<Vec<i32>>) -> bool {
        fn check(g: &[Vec<i32>]) -> bool {
            let m = g.len();
            let n = g[0].len();
            let mut s1: i64 = 0;
            let mut s2: i64 = 0;
            let mut cnt1: HashMap<i64, usize> = HashMap::new();
            let mut cnt2: HashMap<i64, usize> = HashMap::new();

            for row in g {
                for &x in row {
                    let v = x as i64;
                    s2 += v;
                    *cnt2.entry(v).or_insert(0) += 1;
                }
            }

            for i in 0..m.saturating_sub(1) {
                for &x in &g[i] {
                    let v = x as i64;
                    s1 += v;
                    s2 -= v;
                    *cnt1.entry(v).or_insert(0) += 1;
                    if let Some(c) = cnt2.get_mut(&v) {
                        *c -= 1;
                    }
                }

                if s1 == s2 {
                    return true;
                }

                if s1 < s2 {
                    let diff = s2 - s1;
                    if cnt2.get(&diff).copied().unwrap_or(0) > 0
                        && ((m - i - 1 > 1 && n > 1)
                            || (i == m - 2
                                && (g[i + 1][0] as i64 == diff || g[i + 1][n - 1] as i64 == diff))
                            || (n == 1
                                && (g[i + 1][0] as i64 == diff || g[m - 1][0] as i64 == diff)))
                    {
                        return true;
                    }
                } else {
                    let diff = s1 - s2;
                    if cnt1.get(&diff).copied().unwrap_or(0) > 0
                        && ((i + 1 > 1 && n > 1)
                            || (i == 0 && (g[0][0] as i64 == diff || g[0][n - 1] as i64 == diff))
                            || (n == 1 && (g[0][0] as i64 == diff || g[i][0] as i64 == diff)))
                    {
                        return true;
                    }
                }
            }

            false
        }

        let m = grid.len();
        let n = grid[0].len();
        let mut t = vec![vec![0; m]; n];
        for i in 0..m {
            for j in 0..n {
                t[j][i] = grid[i][j];
            }
        }

        check(&grid) || check(&t)
    }
}
