// @desc see:https://leetcode.com/problems/find-number-of-ways-to-reach-the-k-th-stair/description/

use std::collections::HashMap;

impl Solution {
    pub fn ways_to_reach_stair(k: i32) -> i32 {
        let mut memo: HashMap<(i64, bool, u32), i32> = HashMap::new();

        fn dfs(
            i: i64,
            j: bool,
            jump: u32,
            k: i64,
            memo: &mut HashMap<(i64, bool, u32), i32>,
        ) -> i32 {
            if i > k + 1 {
                return 0;
            }
            let key = (i, j, jump);
            if let Some(&v) = memo.get(&key) {
                return v;
            }
            let mut ans = i32::from(i == k);
            if i > 0 && !j {
                ans += dfs(i - 1, true, jump, k, memo);
            }
            ans += dfs(i + (1i64 << jump), false, jump + 1, k, memo);
            memo.insert(key, ans);
            ans
        }

        dfs(1, false, 0, k as i64, &mut memo)
    }
}
