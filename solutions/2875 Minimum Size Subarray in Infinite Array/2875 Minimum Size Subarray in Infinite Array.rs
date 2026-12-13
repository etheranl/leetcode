// @desc see:https://leetcode.com/problems/minimum-size-subarray-in-infinite-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_size_subarray(nums: Vec<i32>, target: i32) -> i32 {
        let s: i64 = nums.iter().map(|&x| x as i64).sum();
        let n = nums.len() as i64;
        let mut target = target as i64;
        let mut a = 0i64;
        if target > s {
            a = n * (target / s);
            target -= (target / s) * s;
        }
        if target == s {
            return n as i32;
        }
        let mut pos = HashMap::from([(0i64, -1i64)]);
        let mut pre = 0i64;
        let mut b = i64::MAX;
        for (i, &x) in nums.iter().enumerate() {
            let i = i as i64;
            pre += x as i64;
            if let Some(&j) = pos.get(&(pre - target)) {
                b = b.min(i - j);
            }
            if let Some(&j) = pos.get(&(pre - (s - target))) {
                b = b.min(n - (i - j));
            }
            pos.insert(pre, i);
        }
        if b == i64::MAX {
            -1
        } else {
            (a + b) as i32
        }
    }
}
