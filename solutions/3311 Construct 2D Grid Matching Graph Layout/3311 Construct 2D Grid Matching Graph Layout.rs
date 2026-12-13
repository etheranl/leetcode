// @desc see:https://leetcode.com/problems/construct-2d-grid-matching-graph-layout/description/

impl Solution {
    pub fn construct_grid_layout(n: i32, edges: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            g[u].push(v);
            g[v].push(u);
        }

        let mut deg = [None; 5];
        for (x, adj) in g.iter().enumerate() {
            deg[adj.len()] = Some(x);
        }

        let mut row = Vec::new();
        if let Some(x) = deg[1] {
            row.push(x);
        } else if deg[4].is_none() {
            let x = deg[2].unwrap();
            for &y in &g[x] {
                if g[y].len() == 2 {
                    row.push(x);
                    row.push(y);
                    break;
                }
            }
        } else {
            let mut x = deg[2].unwrap();
            row.push(x);
            let mut pre = x;
            x = g[x][0];
            while g[x].len() > 2 {
                row.push(x);
                for &y in &g[x] {
                    if y != pre && g[y].len() < 4 {
                        pre = x;
                        x = y;
                        break;
                    }
                }
            }
            row.push(x);
        }

        let row_size = row.len();
        let mut ans = Vec::with_capacity(n / row_size);
        ans.push(row.iter().map(|&x| x as i32).collect());
        let mut vis = vec![false; n];

        for _ in 0..(n / row_size - 1) {
            for &x in &row {
                vis[x] = true;
            }
            let mut nxt = Vec::with_capacity(row_size);
            for &x in &row {
                for &y in &g[x] {
                    if !vis[y] {
                        nxt.push(y);
                        break;
                    }
                }
            }
            ans.push(nxt.iter().map(|&x| x as i32).collect());
            row = nxt;
        }
        ans
    }
}
