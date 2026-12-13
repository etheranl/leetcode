// @desc see:https://leetcode.com/problems/length-of-the-longest-valid-substring/description/

use std::collections::HashSet;

impl Solution {
    pub fn longest_valid_substring(word: String, forbidden: Vec<String>) -> i32 {
        let set: HashSet<&[u8]> = forbidden.iter().map(|s| s.as_bytes()).collect();
        let bytes = word.as_bytes();
        let n = bytes.len();
        let mut i = 0usize;
        let mut ans = 0usize;
        for j in 0..n {
            let start = i.max(j.saturating_sub(9));
            for k in (start..=j).rev() {
                if set.contains(&bytes[k..=j]) {
                    i = k + 1;
                    break;
                }
            }
            ans = ans.max(j - i + 1);
        }
        ans as i32
    }
}
