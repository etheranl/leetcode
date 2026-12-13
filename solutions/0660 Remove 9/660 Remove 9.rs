// @desc see:https://leetcode.com/problems/remove-9/description/

impl Solution {
    pub fn new_integer(mut n: i32) -> i32 {
        let mut res = 0;
        let mut base = 1;
        while n > 0 {
            res += n % 9 * base;
            n /= 9;
            base *= 10;
        }
        res
    }
}
