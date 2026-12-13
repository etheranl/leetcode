// @desc see:https://leetcode.com/problems/most-profitable-path-in-a-tree/description/

impl Solution {
    pub fn most_profitable_path(edges: Vec<Vec<i32>>, bob: i32, amount: Vec<i32>) -> i32 {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }
        let mut ts = vec![n; n];

        fn dfs1(i: usize, fa: usize, t: usize, g: &[Vec<usize>], ts: &mut [usize]) -> bool {
            if i == 0 {
                ts[i] = ts[i].min(t);
                return true;
            }
            for &j in &g[i] {
                if j != fa && dfs1(j, i, t + 1, g, ts) {
                    ts[j] = ts[j].min(t + 1);
                    return true;
                }
            }
            false
        }

        dfs1(bob as usize, usize::MAX, 0, &g, &mut ts);
        ts[bob as usize] = 0;

        fn dfs2(
            i: usize,
            fa: usize,
            t: usize,
            mut v: i32,
            g: &[Vec<usize>],
            ts: &[usize],
            amount: &[i32],
            ans: &mut i32,
        ) {
            if t == ts[i] {
                v += amount[i] >> 1;
            } else if t < ts[i] {
                v += amount[i];
            }
            if g[i].len() == 1 && g[i][0] == fa {
                *ans = (*ans).max(v);
                return;
            }
            for &j in &g[i] {
                if j != fa {
                    dfs2(j, i, t + 1, v, g, ts, amount, ans);
                }
            }
        }

        let mut ans = i32::MIN;
        dfs2(0, usize::MAX, 0, 0, &g, &ts, &amount, &mut ans);
        ans
    }
}
