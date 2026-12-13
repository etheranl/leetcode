// @desc see:https://leetcode.com/problems/find-if-digit-game-can-be-won/description/

impl Solution {
    pub fn can_alice_win(nums: Vec<i32>) -> bool {
        let mut diff = 0;

        for num in nums {
            if matches!(num, 0..10) {
                diff += num;
            } else {
                diff -= num;
            }
        }

        diff != 0
    }
}
