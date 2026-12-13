// @desc see:https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_subarray(mut nums: Vec<i32>, k: i32) -> i32 {
        let f = |arr: &[i32]| -> i32 {
            let mut d: HashMap<i32, i32> = HashMap::new();
            d.insert(0, -1);
            let mut s = 0_i64;
            let k64 = k as i64;
            let mut res = 0;
            for (i, &x) in arr.iter().enumerate() {
                s = (s + x as i64).rem_euclid(k64);
                let rem = s as i32;
                let idx = i as i32;
                if let Some(&j) = d.get(&rem) {
                    res = res.max(idx - j);
                } else {
                    d.insert(rem, idx);
                }
            }
            res
        };

        let mut ans = f(&nums);
        for i in 0..nums.len() {
            let x = nums[i];
            nums[i] = -x;
            ans = ans.max(f(&nums));
            nums[i] = x;
        }
        ans
    }
}
