// @desc see:https://leetcode.com/problems/minimum-cost-to-split-into-ones/description/

impl Solution {
    pub fn min_cost(n: i32) -> i32 {
        let n = n.cast_unsigned();

        (n * (n - 1) / 2).cast_signed()
    }
}
