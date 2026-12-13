// @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-i/description/

fn common_set_bits(_num: i32) -> i32 {
    0
}

impl Solution {
    pub fn find_number() -> i32 {
        let mut n = 0i32;
        for i in 0..31 {
            if common_set_bits(1 << i) > 0 {
                n |= 1 << i;
            }
        }
        n
    }
}
