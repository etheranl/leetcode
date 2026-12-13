// @desc see:https://leetcode.com/problems/maximize-sum-of-at-most-k-distinct-elements/description/

use std::collections::HashSet;

impl Solution {
    pub fn max_k_distinct(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut nums = nums;
        let k = k.cast_unsigned() as usize;
        let set = nums.iter().copied().collect::<HashSet<_>>();

        nums.clear();
        nums.extend(set);

        let compare = |lhs: &_, rhs: &_| i32::cmp(rhs, lhs);

        if k < nums.len() {
            nums.select_nth_unstable_by(k, compare);
            nums.truncate(k);
        }

        nums.sort_unstable_by(compare);

        nums
    }
}
