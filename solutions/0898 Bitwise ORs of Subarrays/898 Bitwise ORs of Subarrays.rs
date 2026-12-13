// @desc see:https://leetcode.com/problems/bitwise-ors-of-subarrays/description/

use std::collections::HashSet;
use std::mem;

impl Solution {
    pub fn subarray_bitwise_o_rs(arr: Vec<i32>) -> i32 {
        let mut result = HashSet::<i32>::new();
        let mut prev = HashSet::new();
        let mut current = HashSet::new();

        for &num in &arr {
            // Calculate subarrays ends with `num`.

            for &x in &prev {
                current.insert(x | num);
            }

            current.insert(num);

            // Add current results to `result`.

            result.extend(&current);

            // Next iteration.

            mem::swap(&mut prev, &mut current);

            current.clear();
        }

        result.len() as _
    }
}
