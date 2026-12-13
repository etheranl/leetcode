// @desc see:https://leetcode.com/problems/minimum-flips-to-make-a-or-b-equal-to-c/description/

impl Solution {
    pub fn min_flips(a: i32, b: i32, c: i32) -> i32 {
        let different = (a | b) ^ c;
        let one_to_zero = a & b & !c;

        (different.count_ones() + one_to_zero.count_ones()) as _
    }
}
