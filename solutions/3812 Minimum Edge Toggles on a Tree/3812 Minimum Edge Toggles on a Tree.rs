// @desc see:https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/description/

impl Solution {
    pub fn minimum_flips(n: i32, edges: Vec<Vec<i32>>, start: String, target: String) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for (i, e) in edges.iter().enumerate() {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push((b, i));
            g[b].push((a, i));
        }

        let mut parent = vec![usize::MAX; n];
        let mut parent_edge = vec![0usize; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        parent[0] = 0;
        while let Some(u) = stack.pop() {
            order.push(u);
            for &(v, idx) in &g[u] {
                if v != parent[u] {
                    parent[v] = u;
                    parent_edge[v] = idx;
                    stack.push(v);
                }
            }
        }

        let mut diff: Vec<bool> = start.bytes().zip(target.bytes()).map(|(a, b)| a != b).collect();
        let mut ans = Vec::new();
        for u in order.into_iter().rev() {
            if u != 0 && diff[u] {
                ans.push(parent_edge[u] as i32);
                diff[parent[u]] = !diff[parent[u]];
            }
        }
        if diff[0] {
            return vec![-1];
        }
        ans.sort_unstable();
        ans
    }
}
