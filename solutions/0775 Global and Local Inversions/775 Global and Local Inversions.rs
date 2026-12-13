// @desc see:https://leetcode.com/problems/global-and-local-inversions/description/

impl Solution {
    pub fn is_ideal_permutation(nums: Vec<i32>) -> bool {
        for (i, num) in (0..).zip(nums) {
            if !matches!(num - i, -1..=1) {
                return false;
            }
        }

        true
    }
}
