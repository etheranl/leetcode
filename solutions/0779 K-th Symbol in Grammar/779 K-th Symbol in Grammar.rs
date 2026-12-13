// @desc see:https://leetcode.com/problems/k-th-symbol-in-grammar/description/

impl Solution {
    pub fn kth_grammar(n: i32, k: i32) -> i32 {
        let _ = n;

        ((k - 1).count_ones() & 1) as _
    }
}
