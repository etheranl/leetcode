// @desc see:https://leetcode.com/problems/guess-the-number-using-bitwise-questions-ii/description/

// Interactive API provided by the LeetCode judge.
fn common_bits(_num: i32) -> i32 {
    0
}

impl Solution {
    pub fn find_number() -> i32 {
        let mut n = 0;
        for i in 0..30 {
            let count1 = common_bits(1 << i);
            let count2 = common_bits(1 << i);
            if count1 > count2 {
                n |= 1 << i;
            }
        }
        n
    }
}
