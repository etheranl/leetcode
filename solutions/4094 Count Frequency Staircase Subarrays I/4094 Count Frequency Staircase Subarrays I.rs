// @desc see:https://leetcode.com/problems/count-frequency-staircase-subarrays-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_staircase(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0i32;

        for i in 0..n {
            let mut map: HashMap<i32, (usize, usize)> = HashMap::new();
            let mut ok = 0usize;
            for &x in &nums[i..] {
                let next_order = map.len() + 1;
                let entry = map.entry(x).or_insert((next_order, 0));
                entry.1 += 1;
                let (order, count) = *entry;
                if count > order {
                    break;
                }
                if count == order {
                    ok += 1;
                    if ok == map.len() {
                        ans += 1;
                    }
                }
            }
        }

        ans
    }
}
