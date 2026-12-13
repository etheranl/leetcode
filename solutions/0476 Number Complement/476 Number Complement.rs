// @desc see:https://leetcode.com/problems/number-complement/description/

impl Solution {
    pub fn find_complement(num: i32) -> i32 {
        let mask = (1_i32 << (32 - num.leading_zeros())).wrapping_sub(1);

        !num & mask
    }
}
