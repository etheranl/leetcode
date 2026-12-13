// @desc see:https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/description/

impl Solution {
    pub fn is_reachable_at_time(sx: i32, sy: i32, fx: i32, fy: i32, t: i32) -> bool {
        let (sx, sy, fx, fy, t) = (
            sx.cast_unsigned(),
            sy.cast_unsigned(),
            fx.cast_unsigned(),
            fy.cast_unsigned(),
            t.cast_unsigned(),
        );

        let distance = sx.abs_diff(fx).max(sy.abs_diff(fy));

        if distance == 0 { t != 1 } else { t >= distance }
    }
}
