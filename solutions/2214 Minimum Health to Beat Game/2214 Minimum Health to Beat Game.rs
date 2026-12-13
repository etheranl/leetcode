// @desc see:https://leetcode.com/problems/minimum-health-to-beat-game/description/

impl Solution {
    pub fn minimum_health(damage: Vec<i32>, armor: i32) -> i64 {
        let mut s = 0i64;
        let mut mx = 0i32;
        for v in damage {
            s += v as i64;
            mx = mx.max(v);
        }
        s - mx.min(armor) as i64 + 1
    }
}
