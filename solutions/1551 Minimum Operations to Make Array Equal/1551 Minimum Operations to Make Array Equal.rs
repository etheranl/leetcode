// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal/description/

impl Solution {
    pub fn min_operations(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let half = n / 2;

        ((n - half) * half) as _
    }
}
