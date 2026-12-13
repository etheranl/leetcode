// @desc see:https://leetcode.com/problems/count-caesar-cipher-pairs/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_pairs(words: Vec<String>) -> i64 {
        let mut cnt: HashMap<Vec<u8>, i64> = HashMap::new();
        for s in words {
            let mut t = s.into_bytes();
            let k = b'z' - t[0];
            for ch in t.iter_mut().skip(1) {
                *ch = b'a' + (*ch - b'a' + k) % 26;
            }
            t[0] = b'z';
            *cnt.entry(t).or_insert(0) += 1;
        }
        cnt.into_values().map(|v| v * (v - 1) / 2).sum()
    }
}
