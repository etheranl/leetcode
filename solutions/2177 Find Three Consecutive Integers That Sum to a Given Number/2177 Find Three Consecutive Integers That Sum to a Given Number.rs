// @desc see:https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/description/

impl Solution {
    pub fn sum_of_three(num: i64) -> Vec<i64> {
        if num % 3 != 0 {
            return Vec::new();
        }
        let x = num / 3;
        vec![x - 1, x, x + 1]
    }
}
