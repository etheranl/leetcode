// @desc see:https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/

impl Solution {
    pub fn count_pairs_of_connectable_servers(edges: Vec<Vec<i32>>, signal_speed: i32) -> Vec<i32> {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            let w = e[2];
            g[a].push((b, w));
            g[b].push((a, w));
        }
        fn dfs(a: usize, fa: usize, ws: i32, speed: i32, g: &[Vec<(usize, i32)>]) -> i32 {
            let mut cnt = if ws % speed == 0 { 1 } else { 0 };
            for &(b, w) in &g[a] {
                if b != fa {
                    cnt += dfs(b, a, ws + w, speed, g);
                }
            }
            cnt
        }
        let mut ans = vec![0; n];
        for a in 0..n {
            let mut s = 0;
            for &(b, w) in &g[a] {
                let t = dfs(b, a, w, signal_speed, &g);
                ans[a] += s * t;
                s += t;
            }
        }
        ans
    }
}
