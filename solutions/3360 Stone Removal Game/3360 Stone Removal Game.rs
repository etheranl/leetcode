// @desc see:https://leetcode.com/problems/stone-removal-game/description/

impl Solution {
    pub fn can_alice_win(n: i32) -> bool {
        matches!(n, 10..19 | 27..34 | 40..45 | 49..)
    }
}
