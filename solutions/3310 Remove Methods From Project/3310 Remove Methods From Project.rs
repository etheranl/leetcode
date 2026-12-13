// @desc see:https://leetcode.com/problems/remove-methods-from-project/description/

impl Solution {
    pub fn remaining_methods(n: i32, k: i32, invocations: Vec<Vec<i32>>) -> Vec<i32> {
        let n = n as usize;
        let k = k as usize;
        let mut f = vec![Vec::new(); n];
        let mut g = vec![Vec::new(); n];

        for e in invocations {
            let (a, b) = (e[0] as usize, e[1] as usize);
            f[a].push(b);
            f[b].push(a);
            g[a].push(b);
        }

        let mut suspicious = vec![false; n];
        let mut stack = vec![k];
        suspicious[k] = true;
        while let Some(u) = stack.pop() {
            for &v in &g[u] {
                if !suspicious[v] {
                    suspicious[v] = true;
                    stack.push(v);
                }
            }
        }

        let mut vis = vec![false; n];
        for i in 0..n {
            if !suspicious[i] && !vis[i] {
                vis[i] = true;
                stack.push(i);
                while let Some(u) = stack.pop() {
                    for &v in &f[u] {
                        if !vis[v] {
                            vis[v] = true;
                            suspicious[v] = false;
                            stack.push(v);
                        }
                    }
                }
            }
        }

        (0..n)
            .filter(|&i| !suspicious[i])
            .map(|i| i as i32)
            .collect()
    }
}
