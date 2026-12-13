// @desc see:https://leetcode.com/problems/brightest-position-on-street/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn brightest_position(lights: Vec<Vec<i32>>) -> i32 {
        let mut diff: BTreeMap<i64, i32> = BTreeMap::new();
        for light in lights {
            let pos = light[0] as i64;
            let r = light[1] as i64;
            *diff.entry(pos - r).or_insert(0) += 1;
            *diff.entry(pos + r + 1).or_insert(0) -= 1;
        }
        let mut mx = 0;
        let mut cur = 0;
        let mut ans = 0i32;
        for (pos, delta) in diff {
            cur += delta;
            if cur > mx {
                mx = cur;
                ans = pos as i32;
            }
        }
        ans
    }
}
