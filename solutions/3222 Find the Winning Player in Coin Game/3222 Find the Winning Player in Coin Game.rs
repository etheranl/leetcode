// @desc see:https://leetcode.com/problems/find-the-winning-player-in-coin-game/description/

impl Solution {
    pub fn winning_player(x: i32, y: i32) -> String {
        let x = x.cast_unsigned();
        let y = y.cast_unsigned();

        String::from(if x.min(y / 4).is_multiple_of(2) { "Bob" } else { "Alice" })
    }
}
