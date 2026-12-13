// @desc see:https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn max_area(height: i32, positions: Vec<i32>, directions: String) -> i64 {
        let h = height as i64;
        let dirs = directions.as_bytes();
        let mut delta: BTreeMap<i64, i64> = BTreeMap::new();
        let mut diff = 0i64;
        let mut res = 0i64;

        for (i, &pos) in positions.iter().enumerate() {
            let pos = pos as i64;
            res += pos;
            if dirs[i] == b'U' {
                diff += 1;
                *delta.entry(h - pos).or_insert(0) -= 2;
                *delta.entry(h * 2 - pos).or_insert(0) += 2;
            } else {
                diff -= 1;
                *delta.entry(pos).or_insert(0) += 2;
                *delta.entry(h + pos).or_insert(0) -= 2;
            }
        }

        let mut ans = res;
        let mut pre = 0i64;
        for (cur, d) in delta {
            res += (cur - pre) * diff;
            pre = cur;
            diff += d;
            ans = ans.max(res);
        }
        ans
    }
}
