// @desc see:https://leetcode.com/problems/check-if-two-chessboard-squares-have-the-same-color/description/

impl Solution {
    pub fn check_two_chessboards(coordinate1: String, coordinate2: String) -> bool {
        ((coordinate1.bytes().sum::<u8>() ^ coordinate2.bytes().sum::<u8>()) & 1) == 0
    }
}
