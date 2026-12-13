// @desc see:https://leetcode.com/problems/minimum-seconds-to-equalize-a-circular-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn minimum_seconds(nums: Vec<i32>) -> i32 {
        let mut d: HashMap<i32, Vec<usize>> = HashMap::new();
        for (i, &x) in nums.iter().enumerate() {
            d.entry(x).or_default().push(i);
        }
        let n = nums.len();
        let mut ans = n;
        for idx in d.values() {
            let mut t = idx[0] + n - idx[idx.len() - 1];
            for w in idx.windows(2) {
                t = t.max(w[1] - w[0]);
            }
            ans = ans.min(t / 2);
        }
        ans as i32
    }
}
