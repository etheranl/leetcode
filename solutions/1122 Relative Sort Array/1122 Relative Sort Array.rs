// @desc see:https://leetcode.com/problems/relative-sort-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn relative_sort_array(arr1: Vec<i32>, arr2: Vec<i32>) -> Vec<i32> {
        let mut arr1 = arr1;
        let ranks = arr2.into_iter().zip(1..).collect::<HashMap<_, u16>>();

        arr1.sort_unstable_by_key(|value| {
            if let Some(&rank) = ranks.get(value) {
                Ok(rank)
            } else {
                Err(*value)
            }
        });

        arr1
    }
}
