// @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-array/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied();

        i32::from(iter.next().is_some_and(|first| iter.any(|x| x != first)))
    }
}
