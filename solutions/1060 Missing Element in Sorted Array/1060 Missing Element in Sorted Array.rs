// @desc see:https://leetcode.com/problems/missing-element-in-sorted-array/description/

impl Solution {
    pub fn missing_element(nums: Vec<i32>, k: i32) -> i32 {
        let mut l = 0;
        let mut h = nums.len();
        while l < h {
            let m = l + (h - l) / 2;
            if nums[m] - nums[0] < k + m as i32 {
                l = m + 1;
            } else {
                h = m;
            }
        }
        nums[0] + l as i32 + k - 1
    }
}
