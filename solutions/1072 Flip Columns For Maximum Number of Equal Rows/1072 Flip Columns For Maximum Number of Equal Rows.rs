// @desc see:https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_equal_rows_after_flips(matrix: Vec<Vec<i32>>) -> i32 {
        let mut buckets = HashMap::new();
        let mut result = 0;

        for row in &matrix {
            let (&first, rest) = row.split_first().unwrap();
            let mut key = [0_u8; 38];

            for (i, &value) in rest.iter().enumerate() {
                if value != first {
                    key[i / 8] |= 1 << (i % 8);
                }
            }

            result = result.max(*buckets.entry(key).and_modify(|count| *count += 1).or_insert(1));
        }

        result
    }
}
