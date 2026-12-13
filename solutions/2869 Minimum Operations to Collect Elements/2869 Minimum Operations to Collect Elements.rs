// @desc see:https://leetcode.com/problems/minimum-operations-to-collect-elements/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, k: i32) -> i32 {
        let target = (1 << (k.cast_unsigned() + 1)) - 2;
        let mut state = 0_u64;
        let mut result = 0;

        for &num in nums.iter().rev() {
            state |= 1 << num as u8;
            result += 1;

            if state & target == target {
                break;
            }
        }

        result
    }
}
