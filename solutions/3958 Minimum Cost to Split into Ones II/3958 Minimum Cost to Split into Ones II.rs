// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones-ii/description/

impl Solution {
    pub fn min_cost(n: i32) -> i64 {
        let n = n as i64;
        n * (n - 1) / 2
    }
}
