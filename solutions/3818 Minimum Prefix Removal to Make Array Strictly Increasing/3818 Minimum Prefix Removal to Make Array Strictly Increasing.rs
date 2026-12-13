// @desc see:https://leetcode.com/problems/minimum-prefix-removal-to-make-array-strictly-increasing/description/

impl Solution {
    pub fn minimum_prefix_length(nums: Vec<i32>) -> i32 {
        let mut iter = nums.iter().copied();

        iter.next_back()
            .and_then(|mut right| {
                iter.rposition(|left| {
                    if left < right {
                        right = left;

                        false
                    } else {
                        true
                    }
                })
            })
            .map_or(0, |i| i as i32 + 1)
    }
}
