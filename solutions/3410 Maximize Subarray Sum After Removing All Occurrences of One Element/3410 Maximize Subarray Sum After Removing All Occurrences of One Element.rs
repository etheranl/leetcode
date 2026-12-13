// @desc see:https://leetcode.com/problems/maximize-subarray-sum-after-removing-all-occurrences-of-one-element/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_subarray_sum(nums: Vec<i32>) -> i64 {
        let mut result = i64::MIN;
        let mut curr = 0i64;
        let mut mn = 0i64;
        let mut mn0 = 0i64;
        let mut mn1: HashMap<i32, i64> = HashMap::new();

        for x in nums {
            let x64 = x as i64;
            curr += x64;
            result = result.max(curr - mn);
            if x < 0 {
                let prev = mn1.get(&x).copied().unwrap_or(0);
                let next = prev.min(mn0) + x64;
                mn1.insert(x, next);
                mn = mn.min(next);
            }
            mn0 = mn0.min(curr);
            mn = mn.min(mn0);
        }
        result
    }
}
