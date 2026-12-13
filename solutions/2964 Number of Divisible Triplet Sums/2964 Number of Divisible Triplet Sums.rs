// @desc see:https://leetcode.com/problems/number-of-divisible-triplet-sums/description/

use std::collections::HashMap;

impl Solution {
    pub fn divisible_triplet_count(nums: Vec<i32>, d: i32) -> i32 {
        let n = nums.len();
        let d64 = d as i64;
        let mut cnt: HashMap<i64, i32> = HashMap::new();
        let mut ans = 0i32;
        for j in 0..n {
            for k in (j + 1)..n {
                let x = (d64 - (nums[j] as i64 + nums[k] as i64) % d64) % d64;
                if let Some(&c) = cnt.get(&x) {
                    ans += c;
                }
            }
            *cnt.entry(nums[j] as i64 % d64).or_insert(0) += 1;
        }
        ans
    }
}
