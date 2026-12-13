// @desc see:https://leetcode.com/problems/sum-of-remoteness-of-all-cells/description/

impl Solution {
    pub fn sum_remoteness(mut grid: Vec<Vec<i32>>) -> i64 {
        fn dfs(i: usize, j: usize, grid: &mut [Vec<i32>]) -> (i64, i64) {
            let n = grid.len();
            let mut s = grid[i][j] as i64;
            let mut t = 1i64;
            grid[i][j] = 0;
            let dirs = [-1isize, 0, 1, 0, -1];
            for k in 0..4 {
                let x = i as isize + dirs[k];
                let y = j as isize + dirs[k + 1];
                if x >= 0 && x < n as isize && y >= 0 && y < n as isize {
                    let (x, y) = (x as usize, y as usize);
                    if grid[x][y] > 0 {
                        let (ss, tt) = dfs(x, y, grid);
                        s += ss;
                        t += tt;
                    }
                }
            }
            (s, t)
        }

        let n = grid.len();
        let cnt: i64 = grid
            .iter()
            .flat_map(|row| row.iter())
            .filter(|&&x| x > 0)
            .count() as i64;
        let mut ans = 0i64;
        for i in 0..n {
            for j in 0..n {
                if grid[i][j] > 0 {
                    let (s, t) = dfs(i, j, &mut grid);
                    ans += (cnt - t) * s;
                }
            }
        }
        ans
    }
}
