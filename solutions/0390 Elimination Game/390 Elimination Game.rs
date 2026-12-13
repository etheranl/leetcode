// @desc see:https://leetcode.com/problems/elimination-game/description/

impl Solution {
    pub fn last_remaining(n: i32) -> i32 {
        (((1 << (31 - n.leading_zeros())) - 1) & (n | 0x5555_5555)) + 1
    }
}
