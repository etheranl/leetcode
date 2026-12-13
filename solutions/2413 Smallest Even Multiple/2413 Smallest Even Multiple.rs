// @desc see:https://leetcode.com/problems/smallest-even-multiple/description/

impl Solution {
    pub fn smallest_even_multiple(n: i32) -> i32 {
        if n % 2 == 0 {
            return n;
        }
        n * 2
    }
}
