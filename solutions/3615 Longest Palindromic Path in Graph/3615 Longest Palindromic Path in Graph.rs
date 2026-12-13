// @desc see:https://leetcode.com/problems/longest-palindromic-path-in-graph/description/

impl Solution {
    pub fn max_len(n: i32, edges: Vec<Vec<i32>>, label: String) -> i32 {
        let n_usize = n as usize;
        let label = label.as_bytes();
        let mut cnt = [0i32; 26];
        for &ch in label {
            cnt[(ch - b'a') as usize] += 1;
        }
        let odd = cnt.iter().filter(|&&c| c % 2 != 0).count() as i32;
        let theoretical_max = n - (odd - 1).max(0);
        if edges.len() == n_usize * (n_usize - 1) / 2 {
            return theoretical_max;
        }

        let mut g = vec![Vec::new(); n_usize];
        for e in edges {
            let (x, y) = (e[0] as usize, e[1] as usize);
            g[x].push(y);
            g[y].push(x);
        }

        let mut memo = vec![vec![vec![-1i32; 1 << n_usize]; n_usize]; n_usize];

        fn dfs(
            x: usize,
            y: usize,
            vis: usize,
            g: &[Vec<usize>],
            label: &[u8],
            memo: &mut [Vec<Vec<i32>>],
        ) -> i32 {
            if memo[x][y][vis] >= 0 {
                return memo[x][y][vis];
            }
            let mut res = 0;
            for &v in &g[x] {
                if (vis >> v) & 1 != 0 {
                    continue;
                }
                for &w in &g[y] {
                    if (vis >> w) & 1 == 0 && w != v && label[w] == label[v] {
                        let r = dfs(v.min(w), v.max(w), vis | (1 << v) | (1 << w), g, label, memo);
                        res = res.max(r + 2);
                    }
                }
            }
            memo[x][y][vis] = res;
            res
        }

        let mut ans = 0;
        for x in 0..n_usize {
            ans = ans.max(dfs(x, x, 1 << x, &g, label, &mut memo) + 1);
            if ans == theoretical_max {
                return ans;
            }
            for &y in &g[x] {
                if x < y && label[x] == label[y] {
                    ans = ans.max(dfs(x, y, (1 << x) | (1 << y), &g, label, &mut memo) + 2);
                    if ans == theoretical_max {
                        return ans;
                    }
                }
            }
        }
        ans
    }
}
