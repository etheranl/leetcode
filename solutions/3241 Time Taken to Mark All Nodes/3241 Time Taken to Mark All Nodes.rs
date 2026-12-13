// @desc see:https://leetcode.com/problems/time-taken-to-mark-all-nodes/description/

impl Solution {
    pub fn time_taken(edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let x = e[0] as usize;
            let y = e[1] as usize;
            g[x].push(y);
            g[y].push(x);
        }

        let mut order = Vec::with_capacity(n);
        let mut parent = vec![usize::MAX; n];
        order.push(0);
        let mut head = 0;
        while head < order.len() {
            let x = order[head];
            head += 1;
            for &y in &g[x] {
                if y != parent[x] {
                    parent[y] = x;
                    order.push(y);
                }
            }
        }

        let mut sub = vec![(0i32, 0i32, usize::MAX); n];
        for &x in order.iter().rev() {
            for &y in &g[x] {
                if y == parent[x] {
                    continue;
                }
                let w = 2 - (y % 2) as i32;
                let d = sub[y].0 + w;
                if d > sub[x].0 {
                    sub[x].1 = sub[x].0;
                    sub[x].0 = d;
                    sub[x].2 = y;
                } else if d > sub[x].1 {
                    sub[x].1 = d;
                }
            }
        }

        let mut ans = vec![0i32; n];
        let mut from_up = vec![0i32; n];
        for &x in &order {
            ans[x] = sub[x].0.max(from_up[x]);
            let w = 2 - (x % 2) as i32;
            for &y in &g[x] {
                if y == parent[x] {
                    continue;
                }
                let mx = if y == sub[x].2 { sub[x].1 } else { sub[x].0 };
                from_up[y] = from_up[x].max(mx) + w;
            }
        }
        ans
    }
}
