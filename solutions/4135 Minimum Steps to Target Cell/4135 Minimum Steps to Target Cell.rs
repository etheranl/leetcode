// @desc see:https://leetcode.com/problems/minimum-steps-to-target-cell/description/

impl Solution {
    pub fn min_steps_to_target(grid: Vec<Vec<i32>>, target: Vec<i32>) -> i32 {
        let dirs = [-1isize, 0, 1, 0, -1];
        let m = grid.len();
        let n = grid[0].len();
        let tx = target[0] as usize;
        let ty = target[1] as usize;
        let mut vis = vec![vec![false; n]; m];
        let mut q = Vec::new();

        for (i, row) in grid.iter().enumerate() {
            for (j, &x) in row.iter().enumerate() {
                let a = i == 0 && ((x >> 0) & 1) == 1;
                let b = i == m - 1 && ((x >> 2) & 1) == 1;
                let c = j == 0 && ((x >> 3) & 1) == 1;
                let d = j == n - 1 && ((x >> 1) & 1) == 1;
                if a || b || c || d {
                    vis[i][j] = true;
                    q.push((i, j));
                }
            }
        }

        let mut ans = 1;
        while !q.is_empty() {
            let mut nq = Vec::new();
            for (i, j) in q {
                if i == tx && j == ty {
                    return ans;
                }
                for k in 0..4 {
                    if ((grid[i][j] >> k) & 1) == 1 {
                        let x = i as isize + dirs[k];
                        let y = j as isize + dirs[k + 1];
                        if x >= 0 && x < m as isize && y >= 0 && y < n as isize {
                            let (xu, yu) = (x as usize, y as usize);
                            if !vis[xu][yu] {
                                vis[xu][yu] = true;
                                nq.push((xu, yu));
                            }
                        }
                    }
                }
            }
            q = nq;
            ans += 1;
        }
        -1
    }
}
