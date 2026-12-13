// @desc see:https://leetcode.com/problems/maximize-greatness-of-an-array/description/

impl Solution {
    pub fn maximize_greatness(nums: Vec<i32>) -> i32 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        nums.sort_unstable();

        let iter_1 = nums.iter().copied();
        let mut iter_2 = iter_1.clone();
        let mut result = 0;

        for num in iter_1 {
            if iter_2.any(|x| x > num) {
                result += 1;
            } else {
                break;
            }
        }

        result
    }
}
