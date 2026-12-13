// @desc see:https://leetcode.com/problems/alt-and-tab-simulation/description/

impl Solution {
    pub fn simulation_result(windows: Vec<i32>, queries: Vec<i32>) -> Vec<i32> {
        let n = windows.len();
        let mut seen = vec![false; n + 1];
        let mut ans = Vec::with_capacity(n);
        for &q in queries.iter().rev() {
            let idx = q as usize;
            if !seen[idx] {
                seen[idx] = true;
                ans.push(q);
            }
        }
        for w in windows {
            if !seen[w as usize] {
                ans.push(w);
            }
        }
        ans
    }
}
