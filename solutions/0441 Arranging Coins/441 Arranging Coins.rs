// @desc see:https://leetcode.com/problems/arranging-coins/description/

impl Solution {
    pub fn arrange_coins(n: i32) -> i32 {
        let n = i64::from(n);
        let mut guess = n;

        while guess * (guess + 1) > n * 2 {
            guess = (guess * guess + n * 2) / (guess * 2 + 1);
        }

        guess as _
    }
}
