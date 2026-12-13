// @desc see:https://leetcode.com/problems/unique-middle-element/description/

impl Solution {
    pub fn is_middle_element_unique(nums: Vec<i32>) -> bool {
        let half = nums.len() / 2;
        let middle = nums[half];

        !(nums[..half].contains(&middle) || nums[half + 1..].contains(&middle))
    }
}
