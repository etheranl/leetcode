// @desc see:https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/description/

impl Solution {
    pub fn min_changes(n: i32, k: i32) -> i32 {
        if (n & k) != k {
            -1
        } else {
            (n ^ k).count_ones() as i32
        }
    }
}
