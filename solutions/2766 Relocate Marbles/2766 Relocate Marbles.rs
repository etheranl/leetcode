// @desc see:https://leetcode.com/problems/relocate-marbles/description/

use std::collections::HashSet;
use std::iter;

impl Solution {
    pub fn relocate_marbles(nums: Vec<i32>, move_from: Vec<i32>, move_to: Vec<i32>) -> Vec<i32> {
        let mut occupied = HashSet::<_>::from_iter(nums);

        iter::zip(move_from, move_to).for_each(|(from, to)| {
            if occupied.remove(&from) {
                occupied.insert(to);
            }
        });

        let mut result = Vec::from_iter(occupied);

        result.sort_unstable();

        result
    }
}
