// @desc see:https://leetcode.com/problems/maximum-length-of-semi-decreasing-subarrays/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_subarray_length(nums: Vec<i32>) -> i32 {
        let mut d: HashMap<i32, Vec<usize>> = HashMap::new();
        for (i, x) in nums.into_iter().enumerate() {
            d.entry(x).or_default().push(i);
        }
        let mut keys: Vec<i32> = d.keys().copied().collect();
        keys.sort_unstable_by(|a, b| b.cmp(a));
        let mut k = usize::MAX;
        let mut ans = 0i32;
        for x in keys {
            let idx = &d[&x];
            let last = idx[idx.len() - 1];
            if last >= k {
                ans = ans.max((last - k + 1) as i32);
            }
            k = k.min(idx[0]);
        }
        ans
    }
}
