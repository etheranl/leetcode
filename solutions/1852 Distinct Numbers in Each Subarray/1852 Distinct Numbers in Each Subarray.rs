// @desc see:https://leetcode.com/problems/distinct-numbers-in-each-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn distinct_numbers(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for &x in &nums[..k] {
            *cnt.entry(x).or_insert(0) += 1;
        }
        let mut ans = Vec::with_capacity(nums.len() - k + 1);
        ans.push(cnt.len() as i32);
        for i in k..nums.len() {
            *cnt.entry(nums[i]).or_insert(0) += 1;
            let out = nums[i - k];
            if let Some(c) = cnt.get_mut(&out) {
                *c -= 1;
                if *c == 0 {
                    cnt.remove(&out);
                }
            }
            ans.push(cnt.len() as i32);
        }
        ans
    }
}
