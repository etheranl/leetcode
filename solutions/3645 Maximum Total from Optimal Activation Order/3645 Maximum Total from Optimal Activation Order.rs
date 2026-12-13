// @desc see:https://leetcode.com/problems/maximum-total-from-optimal-activation-order/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_total(value: Vec<i32>, limit: Vec<i32>) -> i64 {
        let mut g: HashMap<i32, Vec<i32>> = HashMap::new();
        for (v, lim) in value.into_iter().zip(limit.into_iter()) {
            g.entry(lim).or_default().push(v);
        }
        let mut ans = 0i64;
        for (lim, mut vs) in g {
            vs.sort_unstable_by(|a, b| b.cmp(a));
            for &v in vs.iter().take(lim.max(0) as usize) {
                ans += v as i64;
            }
        }
        ans
    }
}
