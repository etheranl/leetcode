// @desc see:https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/description/

impl Solution {
    pub fn interaction_costs(n: i32, edges: Vec<Vec<i32>>, group: Vec<i32>) -> i64 {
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

        let mx = *group.iter().max().unwrap() as usize;
        let mut total = vec![0i32; mx + 1];
        for &x in &group {
            total[x as usize] += 1;
        }

        let mut ans = 0i64;
        let mut cnt = vec![0i32; n];
        for (target, &tot) in total.iter().enumerate() {
            if tot <= 1 {
                continue;
            }
            cnt.fill(0);
            for x in 0..n {
                if group[x] as usize == target {
                    cnt[x] = 1;
                }
            }
            for &x in order.iter().rev() {
                let p = parent[x];
                if p != usize::MAX {
                    let cy = cnt[x] as i64;
                    ans += cy * (tot as i64 - cy);
                    cnt[p] += cnt[x];
                }
            }
        }
        ans
    }
}
