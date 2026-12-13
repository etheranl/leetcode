// @desc see:https://leetcode.com/problems/count-commas-in-range/description/

impl Solution {
    pub fn count_commas(n: i32) -> i32 {
        if n.cast_unsigned() < 1000 { 0 } else { n - 999 }
    }
}
