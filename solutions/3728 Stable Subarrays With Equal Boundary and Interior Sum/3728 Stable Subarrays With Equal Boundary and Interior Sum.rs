// @desc see:https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_stable_subarrays(capacity: Vec<i32>) -> i64 {
        let n = capacity.len();
        let mut s = vec![0i64; n + 1];
        for i in 1..=n {
            s[i] = s[i - 1] + capacity[i - 1] as i64;
        }

        let mut cnt: HashMap<(i32, i64), i64> = HashMap::new();
        let mut ans = 0i64;
        for r in 2..n {
            let l = r - 2;
            let key_l = (capacity[l], capacity[l] as i64 + s[l + 1]);
            *cnt.entry(key_l).or_insert(0) += 1;

            let key_r = (capacity[r], s[r]);
            if let Some(&c) = cnt.get(&key_r) {
                ans += c;
            }
        }
        ans
    }
}
