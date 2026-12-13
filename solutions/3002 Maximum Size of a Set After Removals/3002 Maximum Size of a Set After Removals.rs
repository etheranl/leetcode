// @desc see:https://leetcode.com/problems/maximum-size-of-a-set-after-removals/description/

use std::collections::HashSet;

impl Solution {
    pub fn maximum_set_size(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let s1: HashSet<i32> = nums1.into_iter().collect();
        let s2: HashSet<i32> = nums2.into_iter().collect();
        let mut a = 0usize;
        for &x in &s1 {
            if !s2.contains(&x) {
                a += 1;
            }
        }
        let mut b = 0usize;
        let mut c = 0usize;
        for &x in &s2 {
            if !s1.contains(&x) {
                b += 1;
            } else {
                c += 1;
            }
        }
        a = a.min(n / 2);
        b = b.min(n / 2);
        (a + b + c).min(n) as i32
    }
}
