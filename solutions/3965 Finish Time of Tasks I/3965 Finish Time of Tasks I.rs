// @desc see:https://leetcode.com/problems/finish-time-of-tasks-i/description/

impl Solution {
    pub fn finish_time(n: i32, edges: Vec<Vec<i32>>, base_time: Vec<i32>) -> i64 {
        let n_us = n as usize;
        let mut g = vec![Vec::new(); n_us];
        for e in edges {
            g[e[0] as usize].push(e[1] as usize);
        }

        fn dfs(i: usize, g: &[Vec<usize>], base_time: &[i32]) -> i64 {
            if g[i].is_empty() {
                return base_time[i] as i64;
            }
            let mut earliest = i64::MAX;
            let mut latest = i64::MIN;
            for &j in &g[i] {
                let a = dfs(j, g, base_time);
                earliest = earliest.min(a);
                latest = latest.max(a);
            }
            let own_duration = (latest - earliest) + base_time[i] as i64;
            latest + own_duration
        }

        dfs(0, &g, &base_time)
    }
}
