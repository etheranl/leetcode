// @desc see:https://leetcode.com/problems/maximum-subtree-of-the-same-color/description/

impl Solution {
    pub fn maximum_subtree_size(edges: Vec<Vec<i32>>, colors: Vec<i32>) -> i32 {
        let n = colors.len();
        let mut g = vec![vec![]; n];
        for e in edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        while let Some(u) = stack.pop() {
            order.push(u);
            for &v in &g[u] {
                if v != parent[u] {
                    parent[v] = u;
                    stack.push(v);
                }
            }
        }
        let mut size = vec![1i32; n];
        let mut same = vec![true; n];
        let mut ans = 0;
        for u in order.into_iter().rev() {
            if same[u] {
                ans = ans.max(size[u]);
            }
            let p = parent[u];
            if p != usize::MAX {
                size[p] += size[u];
                if !same[u] || colors[p] != colors[u] {
                    same[p] = false;
                }
            }
        }
        ans
    }
}
