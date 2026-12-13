// @desc see:https://leetcode.com/problems/length-of-longest-v-shaped-diagonal-segment/description/

impl Solution {
    pub fn len_of_v_diagonal(grid: Vec<Vec<i32>>) -> i32 {
        let (m, n) = (grid.len(), grid[0].len());
        let mut f = vec![vec![[[-1i32; 2]; 4]; n]; m];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            cnt: usize,
            grid: &[Vec<i32>],
            f: &mut [Vec<[[i32; 2]; 4]>],
        ) -> i32 {
            const DIRS: [isize; 5] = [1, 1, -1, -1, 1];
            if f[i][j][k][cnt] != -1 {
                return f[i][j][k][cnt];
            }
            let x = i as isize + DIRS[k];
            let y = j as isize + DIRS[k + 1];
            let target = if grid[i][j] == 1 { 2 } else { 2 - grid[i][j] };
            let (m, n) = (grid.len() as isize, grid[0].len() as isize);
            if x < 0 || x >= m || y < 0 || y >= n || grid[x as usize][y as usize] != target {
                f[i][j][k][cnt] = 0;
                return 0;
            }
            let (xu, yu) = (x as usize, y as usize);
            let mut res = dfs(xu, yu, k, cnt, grid, f);
            if cnt > 0 {
                res = res.max(dfs(xu, yu, (k + 1) % 4, 0, grid, f));
            }
            f[i][j][k][cnt] = res + 1;
            res + 1
        }

        let mut ans = 0i32;
        for i in 0..m {
            for j in 0..n {
                if grid[i][j] == 1 {
                    for k in 0..4 {
                        ans = ans.max(dfs(i, j, k, 1, &grid, &mut f) + 1);
                    }
                }
            }
        }
        ans
    }
}
