// @desc see:https://leetcode.com/problems/minimum-impossible-or/description/

impl Solution {
    pub fn min_impossible_or(nums: Vec<i32>) -> i32 {
        let mut bits = 0;

        for num in nums {
            if num.cast_unsigned().is_power_of_two() {
                bits |= num;
            }
        }

        (!bits).isolate_lowest_one()
    }
}
