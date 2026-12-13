// @desc see:https://leetcode.com/problems/find-anagram-mappings/description/

use std::collections::HashMap;

impl Solution {
    pub fn anagram_mappings(a: Vec<i32>, b: Vec<i32>) -> Vec<i32> {
        let mut hs: HashMap<i32, Vec<i32>> = HashMap::new();
        let n = a.len();
        for (i, &x) in b.iter().enumerate() {
            let indexes = hs.entry(x).or_default();
            indexes.push(i as i32);
        }
        let mut res: Vec<i32> = vec![0; n];
        for (i, &x) in a.iter().enumerate() {
            let indexes = hs.entry(x).or_default();
            res[i] = indexes.pop().unwrap();
        }
        res
    }
}
