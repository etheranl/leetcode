// @desc see:https://leetcode.com/problems/find-minimum-operations-to-make-all-elements-divisible-by-three/description/

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>) -> i32 {
        nums.iter().filter(|&&x| x % 3 != 0).count() as i32
    }
}
