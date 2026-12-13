// @desc see:https://leetcode.com/problems/the-most-similar-path-in-a-graph/description/

impl Solution {
    pub fn most_similar(
        n: i32,
        roads: Vec<Vec<i32>>,
        names: Vec<String>,
        target_path: Vec<String>,
    ) -> Vec<i32> {
        let n = n as usize;
        let mut adj = vec![vec![]; n];
        for road in roads {
            let u = road[0] as usize;
            let v = road[1] as usize;
            adj[u].push(v);
            adj[v].push(u);
        }
        let m = target_path.len();
        let mut dp = vec![vec![std::usize::MAX; n]; m];
        let mut prev = vec![vec![std::usize::MAX; n]; m];
        for u in 0..n {
            dp[0][u] = if target_path[0] == names[u] { 0 } else { 1 };
        }
        for i in 1..m {
            for u in 0..n {
                for &v in &adj[u] {
                    let dist = dp[i - 1][v] + if target_path[i] == names[u] { 0 } else { 1 };
                    if dist < dp[i][u] {
                        dp[i][u] = dist;
                        prev[i][u] = v;
                    }
                }
            }
        }
        let mut res = vec![std::usize::MAX; m];
        let mut min = std::usize::MAX;
        for i in 0..n {
            if dp[m - 1][i] < min {
                res[m - 1] = i;
                min = dp[m - 1][i];
            }
        }
        for i in (1..m).rev() {
            res[i - 1] = prev[i][res[i]];
        }
        res.into_iter().map(|x| x as i32).collect()
    }
}
