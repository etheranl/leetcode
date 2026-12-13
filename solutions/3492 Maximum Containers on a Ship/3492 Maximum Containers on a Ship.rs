// @desc see:https://leetcode.com/problems/maximum-containers-on-a-ship/description/

impl Solution {
    pub fn max_containers(n: i32, w: i32, max_weight: i32) -> i32 {
        (max_weight.cast_unsigned() / w.cast_unsigned())
            .min(n.cast_unsigned().pow(2))
            .cast_signed()
    }
}
