// @desc see:https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/description/

impl Solution {
    pub fn maximum_score_after_operations(edges: Vec<Vec<i32>>, values: Vec<i32>) -> i64 {
        fn dfs(i: usize, fa: usize, g: &[Vec<usize>], values: &[i32]) -> (i64, i64) {
            let mut a = 0i64;
            let mut b = 0i64;
            let mut leaf = true;
            for &j in &g[i] {
                if j != fa {
                    leaf = false;
                    let (aa, bb) = dfs(j, i, g, values);
                    a += aa;
                    b += bb;
                }
            }
            let v = values[i] as i64;
            if leaf {
                (v, 0)
            } else {
                (v + a, (v + b).max(a))
            }
        }

        let mut g = vec![Vec::new(); values.len()];
        for e in edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        let (_, b) = dfs(0, usize::MAX, &g, &values);
        b
    }
}
