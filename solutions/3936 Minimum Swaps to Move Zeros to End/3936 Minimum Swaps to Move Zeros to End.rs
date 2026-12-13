// @desc see:https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/description/

impl Solution {
    pub fn minimum_swaps(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied();
        let mut result = 0;

        while iter.any(|num| num == 0) {
            if iter.rfind(|&num| num != 0).is_some() {
                result += 1;
            } else {
                break;
            }
        }

        result
    }
}
