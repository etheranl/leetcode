// @desc see:https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/

use std::cmp::Ordering;
use std::collections::HashMap;

impl Solution {
    pub fn max_equal_adjacent_pairs(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut counts = HashMap::<_, u32>::new();
        let mut equal_pairs = 0;
        let mut max_diff_pairs = 0;

        for &[x, y] in nums.array_windows::<2>() {
            let pair = match x.cmp(&y) {
                Ordering::Less => (x, y),
                Ordering::Equal => {
                    equal_pairs += 1;

                    continue;
                }
                Ordering::Greater => (y, x),
            };

            max_diff_pairs = max_diff_pairs.max(*counts.entry(pair).and_modify(|count| *count += 1).or_insert(1));
        }

        (equal_pairs + max_diff_pairs).cast_signed()
    }
}
