// @desc see:https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/description/

impl Solution {
    pub fn min_moves(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let n = nums.len() as u32;
        let max = nums.iter().copied().fold(0, u32::max);
        let sum = nums.iter().sum::<u32>();

        (max * n - sum).cast_signed()
    }
}
