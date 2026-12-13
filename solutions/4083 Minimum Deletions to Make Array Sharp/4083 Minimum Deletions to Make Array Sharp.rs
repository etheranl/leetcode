// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-array-sharp/description/

impl Solution {
    pub fn min_deletions(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let mut prev = 0;

        for &x in &nums {
            result += i32::from(x == prev);
            prev = x;
        }

        result
    }
}
