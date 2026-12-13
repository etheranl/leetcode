// @desc see:https://leetcode.com/problems/bitwise-or-of-adjacent-elements/description/

impl Solution {
    pub fn or_array(nums: Vec<i32>) -> Vec<i32> {
        nums.windows(2).map(|w| w[0] | w[1]).collect()
    }
}
