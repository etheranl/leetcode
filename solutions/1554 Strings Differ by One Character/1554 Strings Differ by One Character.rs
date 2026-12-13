// @desc see:https://leetcode.com/problems/strings-differ-by-one-character/description/

use std::collections::HashSet;

impl Solution {
    pub fn differ_by_one(dict: Vec<String>) -> bool {
        let n = dict.len();
        let m = dict[0].len();
        for j in 0..m {
            let mut hs: HashSet<String> = HashSet::new();
            for i in 0..n {
                let left = &dict[i][..j];
                let right = &dict[i][j + 1..];
                if !hs.insert(format!("{}{}", left, right)) {
                    return true;
                }
            }
        }
        false
    }
}
