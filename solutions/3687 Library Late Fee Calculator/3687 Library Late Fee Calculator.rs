// @desc see:https://leetcode.com/problems/library-late-fee-calculator/description/

impl Solution {
    pub fn late_fee(days_late: Vec<i32>) -> i32 {
        days_late
            .into_iter()
            .map(|x| match x {
                1 => 1,
                2..=5 => 2 * x,
                _ => 3 * x,
            })
            .sum()
    }
}
