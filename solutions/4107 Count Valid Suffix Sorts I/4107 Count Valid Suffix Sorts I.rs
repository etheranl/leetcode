// @desc see:https://leetcode.com/problems/count-valid-suffix-sorts-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_suffix(nums: Vec<i32>, target: Vec<i32>) -> i32 {
        if nums.len() != target.len() {
            return 0;
        }
        let mut diff: HashMap<i32, i32> = HashMap::new();
        for &x in &nums {
            *diff.entry(x).or_insert(0) += 1;
        }
        for &x in &target {
            let e = diff.entry(x).or_insert(0);
            *e -= 1;
            if *e < 0 {
                return 0;
            }
        }

        let n = nums.len();
        let mut max_i = n as i32 - 1;
        for (i, (&x, &y)) in nums.iter().zip(target.iter()).enumerate() {
            if x != y {
                max_i = i as i32;
                break;
            }
        }

        let mut min_i = 0i32;
        for i in (1..n).rev() {
            if target[i - 1] < target[i] {
                min_i = i as i32;
                break;
            }
        }

        (max_i - min_i + 1).max(0)
    }
}
