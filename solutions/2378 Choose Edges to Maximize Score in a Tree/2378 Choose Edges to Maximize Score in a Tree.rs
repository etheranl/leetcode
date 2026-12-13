// @desc see:https://leetcode.com/problems/choose-edges-to-maximize-score-in-a-tree/description/

impl Solution {
    pub fn max_score(edges: Vec<Vec<i32>>) -> i64 {
        let n = edges.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            let p = edges[i][0] as usize;
            let w = edges[i][1] as i64;
            g[p].push((i, w));
        }

        fn dfs(i: usize, g: &[Vec<(usize, i64)>]) -> (i64, i64) {
            let mut a = 0i64;
            let mut b = 0i64;
            let mut t = 0i64;
            for &(j, w) in &g[i] {
                let s = dfs(j, g);
                a += s.1;
                b += s.1;
                t = t.max(s.0 - s.1 + w);
            }
            b += t;
            (a, b)
        }

        dfs(0, &g).1
    }
}
