// @desc see:https://leetcode.com/problems/high-access-employees/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_high_access_employees(access_times: Vec<Vec<String>>) -> Vec<String> {
        let mut d: HashMap<String, Vec<i32>> = HashMap::new();
        for e in access_times {
            let h: i32 = e[1][..2].parse().unwrap();
            let m: i32 = e[1][2..].parse().unwrap();
            d.entry(e[0].clone()).or_default().push(h * 60 + m);
        }
        let mut ans = Vec::new();
        for (name, mut ts) in d {
            ts.sort_unstable();
            if ts.windows(3).any(|w| w[2] - w[0] < 60) {
                ans.push(name);
            }
        }
        ans
    }
}
