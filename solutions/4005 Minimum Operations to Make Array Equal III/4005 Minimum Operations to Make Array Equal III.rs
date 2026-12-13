// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-equal-iii/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut buckets: Vec<HashMap<i32, usize>> = vec![HashMap::new(); 32];
        let mut totals = [0usize; 32];

        for &x in &nums {
            let l = (32 - x.leading_zeros()) as usize;
            *buckets[l].entry(x).or_insert(0) += 1;
            totals[l] += 1;
        }
        if totals[1] == n {
            return 0;
        }

        let mut candidates = Vec::new();
        for l in 2..32 {
            let total = totals[l];
            if total == 0 {
                continue;
            }
            for (&x, &c) in &buckets[l] {
                if c * 2 > total {
                    candidates.push(x);
                    break;
                }
            }
        }

        let mut result = n as i32;
        for target in candidates {
            let mut c = 0i32;
            for &x in &nums {
                if x == target {
                    continue;
                }
                if x % target == 0 || target % x == 0 {
                    c += 1;
                } else {
                    c += 2;
                }
            }
            result = result.min(c);
        }
        result
    }
}
