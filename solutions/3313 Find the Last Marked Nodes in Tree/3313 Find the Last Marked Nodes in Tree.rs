// @desc see:https://leetcode.com/problems/find-the-last-marked-nodes-in-tree/description/

impl Solution {
    pub fn last_marked_nodes(edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            g[u].push(v);
            g[v].push(u);
        }

        fn bfs(start: usize, g: &[Vec<usize>]) -> Vec<i32> {
            let mut dist = vec![-1i32; g.len()];
            let mut stack = vec![start];
            dist[start] = 0;
            while let Some(u) = stack.pop() {
                for &v in &g[u] {
                    if dist[v] == -1 {
                        dist[v] = dist[u] + 1;
                        stack.push(v);
                    }
                }
            }
            dist
        }

        fn max_node(dist: &[i32]) -> usize {
            let mut mx = 0;
            for (i, &d) in dist.iter().enumerate() {
                if dist[mx] < d {
                    mx = i;
                }
            }
            mx
        }

        let dist1 = bfs(0, &g);
        let a = max_node(&dist1);
        let dist2 = bfs(a, &g);
        let b = max_node(&dist2);
        let dist3 = bfs(b, &g);

        (0..n)
            .map(|i| if dist2[i] > dist3[i] { a as i32 } else { b as i32 })
            .collect()
    }
}
