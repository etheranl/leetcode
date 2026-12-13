// @desc see:https://leetcode.com/problems/minimum-cost-to-acquire-required-items/description/

impl Solution {
    pub fn minimum_cost(cost1: i32, cost2: i32, cost_both: i32, need1: i32, need2: i32) -> i64 {
        let (c1, c2, cb) = (cost1 as i64, cost2 as i64, cost_both as i64);
        let (n1, n2) = (need1 as i64, need2 as i64);
        let a = n1 * c1 + n2 * c2;
        let b = cb * n1.max(n2);
        let mn = n1.min(n2);
        let c = cb * mn + (n1 - mn) * c1 + (n2 - mn) * c2;
        a.min(b).min(c)
    }
}
