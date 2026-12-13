// @desc see:https://leetcode.com/problems/counting-bits/description/

impl Solution {
    pub fn count_bits(num: i32) -> Vec<i32> {
        let num = (num + 1) as _;
        let mut result = vec![0; num];

        for i in 1..num {
            result[i] = result[i & (i - 1)] + 1;
        }

        result
    }
}
