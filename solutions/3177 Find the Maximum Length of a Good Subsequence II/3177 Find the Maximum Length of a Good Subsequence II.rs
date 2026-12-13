// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_length(nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut mp = vec![HashMap::new(); k + 1];
        let mut g = vec![(0, 0, 0); k + 1];
        let mut ans = 0;

        for &x in &nums {
            for h in (0..=k).rev() {
                let mut cur = *mp[h].get(&x).unwrap_or(&0);
                if h > 0 {
                    let prev_best = if g[h - 1].0 != x { g[h - 1].1 } else { g[h - 1].2 };
                    cur = cur.max(prev_best);
                }
                cur += 1;

                let entry = mp[h].entry(x).or_insert(0);
                if cur > *entry {
                    *entry = cur;
                }

                if g[h].0 != x {
                    if cur >= g[h].1 {
                        g[h].2 = g[h].1;
                        g[h].1 = cur;
                        g[h].0 = x;
                    } else if cur > g[h].2 {
                        g[h].2 = cur;
                    }
                } else if cur > g[h].1 {
                    g[h].1 = cur;
                }

                ans = ans.max(cur);
            }
        }
        ans
    }
}
