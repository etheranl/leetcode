// @desc see:https://leetcode.com/problems/calculate-money-in-leetcode-bank/description/

impl Solution {
    pub fn total_money(n: i32) -> i32 {
        let n = n.cast_unsigned();
        let weeks = n / 7;
        let days = n % 7;

        ((weeks * (7 * weeks + 2 * days + 49) + days * days + days) / 2) as _
    }
}
