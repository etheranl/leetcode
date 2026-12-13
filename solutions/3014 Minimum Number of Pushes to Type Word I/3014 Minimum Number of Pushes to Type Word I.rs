// @desc see:https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/description/

impl Solution {
    pub fn minimum_pushes(word: String) -> i32 {
        let n = word.len();
        let quotient = n / 8;
        let remainder = n % 8;

        (4 * (1 + quotient) * quotient + (quotient + 1) * remainder) as _
    }
}
