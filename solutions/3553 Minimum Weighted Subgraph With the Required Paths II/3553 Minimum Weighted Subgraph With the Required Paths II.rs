// @desc see:https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths-ii/description/

impl Solution {
    pub fn minimum_weight(edges: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = edges.len() + 1;
        let mut adj = vec![Vec::new(); n];
        for e in &edges {
            let u = e[0] as usize;
            let v = e[1] as usize;
            let w = e[2] as i64;
            adj[u].push((v, w));
            adj[v].push((u, w));
        }

        let mut node_q = vec![Vec::new(); n];
        for (i, q) in queries.iter().enumerate() {
            node_q[q[0] as usize].push(i);
            node_q[q[1] as usize].push(i);
            node_q[q[2] as usize].push(i);
        }

        let mut uf: Vec<usize> = (0..n).collect();
        let mut rank = vec![0i32; n];
        let mut anc: Vec<usize> = (0..n).collect();

        fn find(uf: &mut [usize], mut x: usize) -> usize {
            let mut r = x;
            while uf[r] != r {
                r = uf[r];
            }
            while uf[x] != r {
                let nxt = uf[x];
                uf[x] = r;
                x = nxt;
            }
            r
        }

        fn union(uf: &mut [usize], rank: &mut [i32], x: usize, y: usize) {
            let mut rx = find(uf, x);
            let mut ry = find(uf, y);
            if rx == ry {
                return;
            }
            if rank[rx] > rank[ry] {
                std::mem::swap(&mut rx, &mut ry);
            }
            uf[rx] = ry;
            if rank[rx] == rank[ry] {
                rank[ry] += 1;
            }
        }

        let mut visited = vec![false; n];
        let mut iter = vec![0usize; n];
        let mut parent = vec![usize::MAX; n];
        let mut dist = vec![0i64; n];
        let mut res = vec![0i64; queries.len()];

        let mut stk = vec![0usize];
        while let Some(&u) = stk.last() {
            if !visited[u] {
                for &qi in &node_q[u] {
                    res[qi] += dist[u];
                    let q = &queries[qi];
                    for &node in q.iter().take(3) {
                        let node = node as usize;
                        if visited[node] {
                            let r = find(&mut uf, node);
                            res[qi] -= dist[anc[r]];
                        }
                    }
                }
                visited[u] = true;
            }

            let list = &adj[u];
            let mut idx = iter[u];
            while idx < list.len() && visited[list[idx].0] {
                idx += 1;
            }
            if idx < list.len() {
                let (v, w) = list[idx];
                iter[u] = idx + 1;
                dist[v] = dist[u] + w;
                parent[v] = u;
                stk.push(v);
            } else {
                stk.pop();
                let p = parent[u];
                if p != usize::MAX {
                    union(&mut uf, &mut rank, u, p);
                    let r = find(&mut uf, p);
                    anc[r] = p;
                }
            }
        }

        res.into_iter().map(|x| x as i32).collect()
    }
}
