// @desc see:https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/description/

impl Solution {
    pub fn find_game_winner(n: i32) -> bool {
        n % 6 != 1
    }
}
