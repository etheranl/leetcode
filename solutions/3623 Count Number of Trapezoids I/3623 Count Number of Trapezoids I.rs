// @desc see:https://leetcode.com/problems/count-number-of-trapezoids-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_trapezoids(points: Vec<Vec<i32>>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut cnt: HashMap<i32, i64> = HashMap::new();
        for p in points {
            *cnt.entry(p[1]).or_insert(0) += 1;
        }
        let mut ans = 0i64;
        let mut s = 0i64;
        for &v in cnt.values() {
            let t = v * (v - 1) / 2 % MOD;
            ans = (ans + s * t) % MOD;
            s = (s + t) % MOD;
        }
        ans as i32
    }
}
