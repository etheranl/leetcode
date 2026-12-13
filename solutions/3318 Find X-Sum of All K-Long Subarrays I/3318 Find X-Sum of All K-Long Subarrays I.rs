// @desc see:https://leetcode.com/problems/find-x-sum-of-all-k-long-subarrays-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn find_x_sum(nums: Vec<i32>, k: i32, x: i32) -> Vec<i32> {
        let k = k as usize;
        let x = x as usize;
        nums.windows(k)
            .map(|sub| {
                let mut freq: HashMap<i32, i32> = HashMap::new();
                for &v in sub {
                    *freq.entry(v).or_insert(0) += 1;
                }
                let mut elems: Vec<(i32, i32)> = freq.into_iter().map(|(v, c)| (c, v)).collect();
                elems.sort_unstable_by(|a, b| b.cmp(a));
                elems.into_iter().take(x).map(|(c, v)| c * v).sum()
            })
            .collect()
    }
}
