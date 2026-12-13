// @desc see:https://leetcode.com/problems/sort-array-by-absolute-value/description/

impl Solution {
    pub fn sort_by_absolute_value(mut nums: Vec<i32>) -> Vec<i32> {
        nums.sort_by_key(|&x| x.abs());
        nums
    }
}
