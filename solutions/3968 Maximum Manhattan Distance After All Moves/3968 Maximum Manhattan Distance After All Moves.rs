// @desc see:https://leetcode.com/problems/maximum-manhattan-distance-after-all-moves/description/

impl Solution {
    pub fn max_distance(moves: String) -> i32 {
        let mut h = 0_i32;
        let mut v = 0_i32;
        let mut slots = 0;

        for m in moves.bytes() {
            match m {
                b'U' => v += 1,
                b'D' => v -= 1,
                b'L' => h += 1,
                b'R' => h -= 1,
                _ => slots += 1,
            }
        }

        h.abs() + v.abs() + slots
    }
}
