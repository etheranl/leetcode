// @desc see:https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/description/

impl Solution {
    pub fn sum_of_good_integers(n: i32, k: i32) -> i32 {
        let start = 1.max(n - k);
        let end = n + k;
        (start..=end).filter(|&x| (n & x) == 0).sum()
    }
}
