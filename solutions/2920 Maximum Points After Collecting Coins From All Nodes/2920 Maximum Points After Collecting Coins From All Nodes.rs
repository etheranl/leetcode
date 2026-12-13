// @desc see:https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/description/

impl Solution {
    pub fn maximum_points(edges: Vec<Vec<i32>>, coins: Vec<i32>, k: i32) -> i32 {
        fn dfs(
            i: usize,
            fa: usize,
            j: usize,
            g: &[Vec<usize>],
            coins: &[i32],
            k: i32,
            f: &mut [Vec<i32>],
        ) -> i32 {
            if f[i][j] != -1 {
                return f[i][j];
            }
            let mut a = (coins[i] >> j) - k;
            let mut b = coins[i] >> (j + 1);
            for &c in &g[i] {
                if c != fa {
                    a += dfs(c, i, j, g, coins, k, f);
                    if j < 14 {
                        b += dfs(c, i, j + 1, g, coins, k, f);
                    }
                }
            }
            f[i][j] = a.max(b);
            f[i][j]
        }

        let n = coins.len();
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        let mut f = vec![vec![-1; 15]; n];
        dfs(0, usize::MAX, 0, &g, &coins, k, &mut f)
    }
}
