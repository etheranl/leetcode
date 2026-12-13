// @desc see:https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn widest_pair_of_indices(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut first_seen: HashMap<i64, isize> = HashMap::new();
        first_seen.insert(0, -1);
        let mut s = 0i64;
        let mut ans = 0i32;
        for (i, (&a, &b)) in nums1.iter().zip(nums2.iter()).enumerate() {
            s += (a - b) as i64;
            if let Some(&j) = first_seen.get(&s) {
                ans = ans.max((i as isize - j) as i32);
            } else {
                first_seen.insert(s, i as isize);
            }
        }
        ans
    }
}
