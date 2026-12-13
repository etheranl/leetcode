// @desc see:https://leetcode.com/problems/minimum-index-sum-of-common-elements/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_sum(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut d: HashMap<i32, usize> = HashMap::new();
        for (i, &x) in nums2.iter().enumerate() {
            d.entry(x).or_insert(i);
        }
        let mut ans = usize::MAX;
        for (i, &x) in nums1.iter().enumerate() {
            if let Some(&j) = d.get(&x) {
                ans = ans.min(i + j);
            }
        }
        if ans == usize::MAX { -1 } else { ans as i32 }
    }
}
