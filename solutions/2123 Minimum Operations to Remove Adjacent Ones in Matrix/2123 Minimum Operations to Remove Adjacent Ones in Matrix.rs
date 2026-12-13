// @desc see:https://leetcode.com/problems/minimum-operations-to-remove-adjacent-ones-in-matrix/description/

impl Solution {
    pub fn minimum_operations(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let total = m * n;
        let mut match_arr = vec![usize::MAX; total];
        let mut g = vec![Vec::new(); total];
        let mut odd_nodes = Vec::new();
        for i in 0..m {
            for j in 0..n {
                if (i + j) & 1 == 1 && grid[i][j] == 1 {
                    let x = i * n + j;
                    odd_nodes.push(x);
                    if i + 1 < m && grid[i + 1][j] == 1 {
                        g[x].push(x + n);
                    }
                    if i > 0 && grid[i - 1][j] == 1 {
                        g[x].push(x - n);
                    }
                    if j + 1 < n && grid[i][j + 1] == 1 {
                        g[x].push(x + 1);
                    }
                    if j > 0 && grid[i][j - 1] == 1 {
                        g[x].push(x - 1);
                    }
                }
            }
        }

        fn find(
            i: usize,
            stamp: usize,
            g: &[Vec<usize>],
            vis: &mut [usize],
            match_arr: &mut [usize],
        ) -> bool {
            for &j in &g[i] {
                if vis[j] != stamp {
                    vis[j] = stamp;
                    if match_arr[j] == usize::MAX || find(match_arr[j], stamp, g, vis, match_arr) {
                        match_arr[j] = i;
                        return true;
                    }
                }
            }
            false
        }

        let mut vis = vec![0usize; total];
        let mut ans = 0;
        for (idx, &i) in odd_nodes.iter().enumerate() {
            if find(i, idx + 1, &g, &mut vis, &mut match_arr) {
                ans += 1;
            }
        }
        ans
    }
}
