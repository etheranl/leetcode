// @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-i/description/

impl Solution {
    pub fn added_integer(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        fn min(nums: &[i32]) -> i32 {
            nums.iter().copied().fold(i32::MAX, i32::min)
        }

        min(&nums2) - min(&nums1)
    }
}
