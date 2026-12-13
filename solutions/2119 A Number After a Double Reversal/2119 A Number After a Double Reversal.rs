// @desc see:https://leetcode.com/problems/a-number-after-a-double-reversal/description/

impl Solution {
    pub fn is_same_after_reversals(num: i32) -> bool {
        num == 0 || num % 10 != 0
    }
}
