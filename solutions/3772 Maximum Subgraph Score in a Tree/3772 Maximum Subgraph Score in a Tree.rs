// @desc see:https://leetcode.com/problems/maximum-subgraph-score-in-a-tree/description/

impl Solution {
    pub fn max_subgraph_score(n: i32, edges: Vec<Vec<i32>>, good: Vec<i32>) -> Vec<i32> {
        let n = n as usize;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (x, y) = (e[0] as usize, e[1] as usize);
            g[x].push(y);
            g[y].push(x);
        }

        let mut parent = vec![usize::MAX; n];
        let mut order = Vec::with_capacity(n);
        let mut stack = vec![0usize];
        while let Some(x) = stack.pop() {
            order.push(x);
            for &y in &g[x] {
                if y != parent[x] {
                    parent[y] = x;
                    stack.push(y);
                }
            }
        }

        let mut ans: Vec<i32> = good.into_iter().map(|v| v * 2 - 1).collect();
        for &x in order.iter().rev() {
            let p = parent[x];
            if p != usize::MAX {
                ans[p] += ans[x].max(0);
            }
        }
        for &x in &order {
            for &y in &g[x] {
                if y != parent[x] {
                    let score_f = ans[x] - ans[y].max(0);
                    ans[y] += score_f.max(0);
                }
            }
        }
        ans
    }
}
