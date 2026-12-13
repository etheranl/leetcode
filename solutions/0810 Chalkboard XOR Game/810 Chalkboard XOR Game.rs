// @desc see:https://leetcode.com/problems/chalkboard-xor-game/description/

impl Solution {
    pub fn xor_game(nums: Vec<i32>) -> bool {
        let mut total_xor = 0;

        for num in &nums {
            total_xor ^= num;
        }

        total_xor == 0 || nums.len().is_multiple_of(2)
    }
}
