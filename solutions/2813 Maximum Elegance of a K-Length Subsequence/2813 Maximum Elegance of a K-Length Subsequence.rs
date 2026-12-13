// @desc see:https://leetcode.com/problems/maximum-elegance-of-a-k-length-subsequence/description/

use std::collections::HashSet;

impl Solution {
    pub fn find_maximum_elegance(mut items: Vec<Vec<i32>>, k: i32) -> i64 {
        let k = k as usize;
        items.sort_unstable_by(|a, b| b[0].cmp(&a[0]));
        let mut tot = 0i64;
        let mut vis = HashSet::new();
        let mut dup = Vec::new();
        for item in &items[..k] {
            let p = item[0] as i64;
            let c = item[1];
            tot += p;
            if !vis.insert(c) {
                dup.push(p);
            }
        }
        let d = vis.len() as i64;
        let mut ans = tot + d * d;
        for item in &items[k..] {
            let p = item[0] as i64;
            let c = item[1];
            if vis.contains(&c) {
                continue;
            }
            if let Some(old) = dup.pop() {
                vis.insert(c);
                tot += p - old;
                let d = vis.len() as i64;
                ans = ans.max(tot + d * d);
            } else {
                break;
            }
        }
        ans
    }
}
