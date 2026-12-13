// @desc see:https://leetcode.com/problems/find-the-kth-largest-integer-in-the-array/description/

use std::mem;

impl Solution {
    pub fn kth_largest_number(nums: Vec<String>, k: i32) -> String {
        let mut nums = nums;

        mem::take(
            nums.select_nth_unstable_by(k.cast_unsigned() as usize - 1, |x, y| {
                y.len().cmp(&x.len()).then_with(|| y.cmp(x))
            })
            .1,
        )
    }
}
