// @desc see:https://leetcode.com/problems/minimum-discards-to-balance-inventory/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_arrivals_to_discard(arrivals: Vec<i32>, w: i32, m: i32) -> i32 {
        let w = w as usize;
        let n = arrivals.len();
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut marked = vec![0i32; n];
        let mut ans = 0;

        for (i, &x) in arrivals.iter().enumerate() {
            if i >= w {
                *cnt.entry(arrivals[i - w]).or_insert(0) -= marked[i - w];
            }
            let c = cnt.entry(x).or_insert(0);
            if *c >= m {
                ans += 1;
            } else {
                marked[i] = 1;
                *c += 1;
            }
        }
        ans
    }
}
