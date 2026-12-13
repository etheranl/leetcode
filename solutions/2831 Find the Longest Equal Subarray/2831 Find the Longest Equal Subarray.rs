// @desc see:https://leetcode.com/problems/find-the-longest-equal-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_equal_subarray(nums: Vec<i32>, k: i32) -> i32 {
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        let mut mx = 0;
        let mut l = 0;
        for (r, &x) in nums.iter().enumerate() {
            let e = cnt.entry(x).or_insert(0);
            *e += 1;
            mx = mx.max(*e);
            if (r - l + 1) as i32 - mx > k {
                *cnt.get_mut(&nums[l]).unwrap() -= 1;
                l += 1;
            }
        }
        mx
    }
}
