// @desc see:https://leetcode.com/problems/minimum-generations-to-target-point/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_generations(points: Vec<Vec<i32>>, target: Vec<i32>) -> i32 {
        let tar = [target[0] as i64, target[1] as i64, target[2] as i64];
        let mut cur: HashSet<[i64; 3]> = points
            .into_iter()
            .map(|p| [p[0] as i64, p[1] as i64, p[2] as i64])
            .collect();

        let mut ans = 0;
        loop {
            if cur.contains(&tar) {
                return ans;
            }
            let mut nxt = cur.clone();
            for &p in &cur {
                for &q in &cur {
                    nxt.insert([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]);
                }
            }
            if nxt.len() == cur.len() {
                return -1;
            }
            cur = nxt;
            ans += 1;
        }
    }
}
