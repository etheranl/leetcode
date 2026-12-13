// @desc see:https://leetcode.com/problems/special-array-i/description/

impl Solution {
    pub fn is_array_special(nums: Vec<i32>) -> bool {
        let mut iter = nums.iter().copied();

        iter.next().is_none_or(|mut prev| {
            iter.all(|num| {
                let result = (num ^ prev) & 1 != 0;

                prev = num;

                result
            })
        })
    }
}
