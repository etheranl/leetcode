// @desc see:https://leetcode.com/problems/maximum-number-of-equal-length-runs/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_same_length_runs(s: String) -> i32 {
        let bytes = s.as_bytes();
        let n = bytes.len();
        let mut cnt: HashMap<usize, i32> = HashMap::new();
        let mut ans = 0;
        let mut i = 0;
        while i < n {
            let mut j = i + 1;
            while j < n && bytes[j] == bytes[i] {
                j += 1;
            }
            let e = cnt.entry(j - i).or_insert(0);
            *e += 1;
            ans = ans.max(*e);
            i = j;
        }
        ans
    }
}
