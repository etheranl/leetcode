// @desc see:https://leetcode.com/problems/paths-in-maze-that-lead-to-same-room/description/

use std::collections::HashSet;

impl Solution {
    pub fn number_of_paths(n: i32, corridors: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut g = vec![HashSet::new(); n + 1];
        for c in &corridors {
            let a = c[0] as usize;
            let b = c[1] as usize;
            g[a].insert(b);
            g[b].insert(a);
        }
        let mut ans = 0;
        for c in 1..=n {
            let nxt: Vec<usize> = g[c].iter().copied().collect();
            let m = nxt.len();
            for i in 0..m {
                for j in (i + 1)..m {
                    if g[nxt[j]].contains(&nxt[i]) {
                        ans += 1;
                    }
                }
            }
        }
        ans / 3
    }
}
