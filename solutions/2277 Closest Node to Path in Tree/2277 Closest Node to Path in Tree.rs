// @desc see:https://leetcode.com/problems/closest-node-to-path-in-tree/description/

impl Solution {
    pub fn closest_node(n: i32, edges: Vec<Vec<i32>>, query: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        const LOG: usize = 16;
        let mut depths = vec![0usize; n];
        let mut up = vec![[0usize; LOG]; n];
        let mut stack = vec![(0usize, 0usize)];
        while let Some((u, p)) = stack.pop() {
            up[u][0] = p;
            for bit in 1..LOG {
                up[u][bit] = up[up[u][bit - 1]][bit - 1];
            }
            for &v in &g[u] {
                if v != p {
                    depths[v] = depths[u] + 1;
                    stack.push((v, u));
                }
            }
        }

        let lca = |mut a: usize, mut b: usize| -> usize {
            if depths[a] < depths[b] {
                std::mem::swap(&mut a, &mut b);
            }
            let diff = depths[a] - depths[b];
            for bit in 0..LOG {
                if (diff >> bit) & 1 == 1 {
                    a = up[a][bit];
                }
            }
            if a == b {
                return a;
            }
            for bit in (0..LOG).rev() {
                if up[a][bit] != up[b][bit] {
                    a = up[a][bit];
                    b = up[b][bit];
                }
            }
            up[a][0]
        };

        query
            .into_iter()
            .map(|item| {
                let (a, b, q) = (item[0] as usize, item[1] as usize, item[2] as usize);
                let candidates = [lca(a, b), lca(a, q), lca(b, q)];
                *candidates.iter().max_by_key(|&&c| depths[c]).unwrap() as i32
            })
            .collect()
    }
}
