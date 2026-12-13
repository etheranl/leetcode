// @desc see:https://leetcode.com/problems/find-the-closest-marked-node/description/

impl Solution {
    pub fn minimum_distance(
        n: i32,
        edges: Vec<Vec<i32>>,
        s: i32,
        marked: Vec<i32>,
    ) -> i32 {
        const INF: i64 = 1i64 << 50;
        let n = n as usize;
        let mut g = vec![vec![INF; n]; n];
        for e in edges {
            let (u, v, w) = (e[0] as usize, e[1] as usize, e[2] as i64);
            g[u][v] = g[u][v].min(w);
        }

        let mut dist = vec![INF; n];
        dist[s as usize] = 0;
        let mut vis = vec![false; n];

        for _ in 0..n {
            let mut t = usize::MAX;
            for j in 0..n {
                if !vis[j] && (t == usize::MAX || dist[j] < dist[t]) {
                    t = j;
                }
            }
            if t == usize::MAX || dist[t] >= INF {
                break;
            }
            vis[t] = true;
            for j in 0..n {
                dist[j] = dist[j].min(dist[t] + g[t][j]);
            }
        }

        let ans = marked
            .into_iter()
            .map(|i| dist[i as usize])
            .min()
            .unwrap_or(INF);
        if ans >= INF { -1 } else { ans as i32 }
    }
}
