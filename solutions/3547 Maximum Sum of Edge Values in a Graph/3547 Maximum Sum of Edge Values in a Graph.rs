// @desc see:https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/

impl Solution {
    pub fn max_score(n: i32, edges: Vec<Vec<i32>>) -> i64 {
        let n64 = n as i64;
        let mut a = n64;
        let mut b = n64;
        let mut ans = 0i64;
        for c in (1..n64).rev() {
            ans += a * c;
            a = b;
            b = c;
        }
        if edges.len() == n as usize {
            ans += a * b;
        }
        ans
    }
}
