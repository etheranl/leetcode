// @desc see:https://leetcode.com/problems/sequential-grid-path-cover/description/

impl Solution {
    pub fn find_path(grid: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
        let _ = k;
        let m = grid.len();
        let n = grid[0].len();
        let dirs = [-1isize, 0, 1, 0, -1];

        fn dfs(
            i: usize,
            j: usize,
            v: i32,
            grid: &[Vec<i32>],
            dirs: &[isize; 5],
            st: &mut u64,
            path: &mut Vec<Vec<i32>>,
        ) -> bool {
            let m = grid.len();
            let n = grid[0].len();
            path.push(vec![i as i32, j as i32]);
            if path.len() == m * n {
                return true;
            }
            let idx = i * n + j;
            *st |= 1u64 << idx;
            let nv = if grid[i][j] == v { v + 1 } else { v };
            for t in 0..4 {
                let nx = i as isize + dirs[t];
                let ny = j as isize + dirs[t + 1];
                if nx >= 0 && nx < m as isize && ny >= 0 && ny < n as isize {
                    let (nx, ny) = (nx as usize, ny as usize);
                    let idx2 = nx * n + ny;
                    if ((*st >> idx2) & 1) == 0 && (grid[nx][ny] == 0 || grid[nx][ny] == nv) {
                        if dfs(nx, ny, nv, grid, dirs, st, path) {
                            return true;
                        }
                    }
                }
            }
            path.pop();
            *st ^= 1u64 << idx;
            false
        }

        let mut path = Vec::new();
        let mut st = 0u64;
        for i in 0..m {
            for j in 0..n {
                if grid[i][j] == 0 || grid[i][j] == 1 {
                    if dfs(i, j, 1, &grid, &dirs, &mut st, &mut path) {
                        return path;
                    }
                    path.clear();
                    st = 0;
                }
            }
        }

        Vec::new()
    }
}
