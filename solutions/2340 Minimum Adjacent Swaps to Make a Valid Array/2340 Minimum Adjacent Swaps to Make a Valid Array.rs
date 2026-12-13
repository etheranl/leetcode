// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-make-a-valid-array/description/

impl Solution {
    pub fn minimum_swaps(nums: Vec<i32>) -> i32 {
        let mut i = 0usize;
        let mut j = 0usize;
        for (k, &v) in nums.iter().enumerate() {
            if v < nums[i] || (v == nums[i] && k < i) {
                i = k;
            }
            if v > nums[j] || (v == nums[j] && k > j) {
                j = k;
            }
        }
        if i == j {
            return 0;
        }
        if i < j {
            (i + nums.len() - 1 - j) as i32
        } else {
            (i + nums.len() - 2 - j) as i32
        }
    }
}
