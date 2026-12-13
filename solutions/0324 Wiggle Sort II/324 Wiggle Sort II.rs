// @desc see:https://leetcode.com/problems/wiggle-sort-ii/description/

impl Solution {
    pub fn wiggle_sort(nums: &mut Vec<i32>) {
        let n = nums.len();
        let mut arr = nums.clone();
        arr.sort_unstable();
        let mid = (n - 1) >> 1;
        for (k, slot) in nums.iter_mut().enumerate() {
            if k % 2 == 0 {
                *slot = arr[mid - k / 2];
            } else {
                *slot = arr[n - 1 - k / 2];
            }
        }
    }
}
