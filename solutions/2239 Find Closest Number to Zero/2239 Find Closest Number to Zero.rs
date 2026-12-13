// @desc see:https://leetcode.com/problems/find-closest-number-to-zero/description/

impl Solution {
    pub fn find_closest_number(nums: Vec<i32>) -> i32 {
        nums.iter()
            .copied()
            .min_by_key(|&x| if x < 0 { 1 - x * 2 } else { x * 2 })
            .unwrap()
    }
}
