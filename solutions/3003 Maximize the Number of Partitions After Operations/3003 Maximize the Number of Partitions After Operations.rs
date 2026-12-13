// @desc see:https://leetcode.com/problems/maximize-the-number-of-partitions-after-operations/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_partitions_after_operations(s: String, k: i32) -> i32 {
        fn dfs(
            i: usize,
            cur: u32,
            t: bool,
            s: &[u8],
            k: u32,
            f: &mut HashMap<(usize, u32, bool), i32>,
        ) -> i32 {
            if i >= s.len() {
                return 1;
            }
            if let Some(&v) = f.get(&(i, cur, t)) {
                return v;
            }
            let v = 1u32 << (s[i] - b'a');
            let nxt = cur | v;
            let mut ans = if nxt.count_ones() > k {
                dfs(i + 1, v, t, s, k, f) + 1
            } else {
                dfs(i + 1, nxt, t, s, k, f)
            };
            if t {
                for j in 0..26 {
                    let b = 1u32 << j;
                    let nxt = cur | b;
                    if nxt.count_ones() > k {
                        ans = ans.max(dfs(i + 1, b, false, s, k, f) + 1);
                    } else {
                        ans = ans.max(dfs(i + 1, nxt, false, s, k, f));
                    }
                }
            }
            f.insert((i, cur, t), ans);
            ans
        }

        let mut f = HashMap::new();
        dfs(0, 0, true, s.as_bytes(), k as u32, &mut f)
    }
}
