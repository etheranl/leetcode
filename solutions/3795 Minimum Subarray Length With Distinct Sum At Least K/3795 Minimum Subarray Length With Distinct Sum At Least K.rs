// @desc see:https://leetcode.com/problems/minimum-subarray-length-with-distinct-sum-at-least-k/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_length(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let k = k as i64;
        let mut ans = n + 1;
        let mut cnt: HashMap<i32, usize> = HashMap::new();
        let mut l = 0;
        let mut s = 0i64;
        for r in 0..n {
            let entry = cnt.entry(nums[r]).or_insert(0);
            *entry += 1;
            if *entry == 1 {
                s += nums[r] as i64;
            }
            while s >= k {
                ans = ans.min(r - l + 1);
                let left_cnt = cnt.get_mut(&nums[l]).unwrap();
                *left_cnt -= 1;
                if *left_cnt == 0 {
                    s -= nums[l] as i64;
                }
                l += 1;
            }
        }
        if ans > n { -1 } else { ans as i32 }
    }
}
