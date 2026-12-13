// @desc see:https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn max_intersection_count(y: Vec<i32>) -> i32 {
        let n = y.len();
        let mut line: BTreeMap<i64, i32> = BTreeMap::new();
        for i in 1..n {
            let start = 2 * y[i - 1] as i64;
            let mut end = 2 * y[i] as i64;
            if i != n - 1 {
                if y[i] > y[i - 1] {
                    end -= 1;
                } else {
                    end += 1;
                }
            }
            let a = start.min(end);
            let b = start.max(end);
            *line.entry(a).or_insert(0) += 1;
            *line.entry(b + 1).or_insert(0) -= 1;
        }
        let mut ans = 0;
        let mut intersection = 0;
        for &delta in line.values() {
            intersection += delta;
            ans = ans.max(intersection);
        }
        ans
    }
}
