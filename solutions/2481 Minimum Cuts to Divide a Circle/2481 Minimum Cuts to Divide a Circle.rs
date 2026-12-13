// @desc see:https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/description/

impl Solution {
    pub fn number_of_cuts(n: i32) -> i32 {
        if n > 1 && n % 2 == 1 {
            return n;
        }
        n >> 1
    }
}
