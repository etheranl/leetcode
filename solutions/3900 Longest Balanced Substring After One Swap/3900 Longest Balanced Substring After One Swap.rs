// @desc see:https://leetcode.com/problems/longest-balanced-substring-after-one-swap/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_balanced(s: String) -> i32 {
        let cnt0 = s.bytes().filter(|&b| b == b'0').count() as i32;
        let cnt1 = s.len() as i32 - cnt0;
        let mut pos: HashMap<i32, Vec<i32>> = HashMap::new();
        pos.insert(0, vec![-1]);

        let mut ans = 0;
        let mut pre = 0;
        for (i, b) in s.bytes().enumerate() {
            let i = i as i32;
            if b == b'1' {
                pre += 1;
            } else {
                pre -= 1;
            }
            let entry = pos.entry(pre).or_default();
            if entry.len() < 2 {
                entry.push(i);
            }
            ans = ans.max(i - entry[0]);

            if let Some(p) = pos.get(&(pre - 2)) {
                if (i - p[0] - 2) / 2 < cnt0 {
                    ans = ans.max(i - p[0]);
                } else if p.len() > 1 {
                    ans = ans.max(i - p[1]);
                }
            }

            if let Some(p) = pos.get(&(pre + 2)) {
                if (i - p[0] - 2) / 2 < cnt1 {
                    ans = ans.max(i - p[0]);
                } else if p.len() > 1 {
                    ans = ans.max(i - p[1]);
                }
            }
        }
        ans
    }
}
