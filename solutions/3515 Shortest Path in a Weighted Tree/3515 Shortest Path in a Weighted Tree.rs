// @desc see:https://leetcode.com/problems/shortest-path-in-a-weighted-tree/description/

impl Solution {
    pub fn tree_queries(n: i32, edges: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let mut adj = vec![Vec::new(); n];
        for e in edges {
            let (u, v, w) = (e[0] as usize - 1, e[1] as usize - 1, e[2]);
            adj[u].push((v, w));
            adj[v].push((u, w));
        }

        let mut l = vec![0usize; n];
        let mut r = vec![0usize; n];
        let mut parent = vec![usize::MAX; n];
        let mut dist = vec![0i64; n];
        let mut edge_w = vec![0i32; n];

        enum Step {
            Enter(usize),
            Exit(usize),
        }

        let mut cnt = 0usize;
        let mut stk = Vec::with_capacity(2 * n);
        stk.push(Step::Enter(0));
        while let Some(step) = stk.pop() {
            match step {
                Step::Enter(u) => {
                    l[u] = cnt;
                    cnt += 1;
                    stk.push(Step::Exit(u));
                    for &(v, w) in &adj[u] {
                        if v == parent[u] {
                            continue;
                        }
                        parent[v] = u;
                        edge_w[v] = w;
                        dist[v] = dist[u] + w as i64;
                        stk.push(Step::Enter(v));
                    }
                }
                Step::Exit(u) => {
                    r[u] = cnt;
                }
            }
        }

        let mut bit = vec![0i64; n + 1];
        let add = |bit: &mut [i64], idx: usize, delta: i64| {
            let mut x = idx + 1;
            while x <= n {
                bit[x] += delta;
                x += x & (!x + 1);
            }
        };
        let query = |bit: &[i64], idx: usize| -> i64 {
            let mut sum = 0i64;
            let mut x = idx + 1;
            while x > 0 {
                sum += bit[x];
                x -= x & (!x + 1);
            }
            sum
        };

        let mut res = Vec::new();
        for q in queries {
            if q[0] == 1 {
                let mut u = q[1] as usize - 1;
                let mut v = q[2] as usize - 1;
                let w = q[3];
                if l[u] > l[v] {
                    std::mem::swap(&mut u, &mut v);
                }
                let diff = w as i64 - edge_w[v] as i64;
                if diff != 0 {
                    add(&mut bit, l[v], diff);
                    add(&mut bit, r[v], -diff);
                    edge_w[v] = w;
                }
            } else {
                let x = q[1] as usize - 1;
                res.push((dist[x] + query(&bit, l[x])) as i32);
            }
        }

        res
    }
}
