// @desc see:https://leetcode.com/problems/sort-features-by-popularity/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn sort_features(mut features: Vec<String>, responses: Vec<String>) -> Vec<String> {
        let mut cnt: HashMap<&str, usize> = HashMap::new();
        for resp in &responses {
            let mut seen = HashSet::new();
            for word in resp.split(' ') {
                if seen.insert(word) {
                    *cnt.entry(word).or_insert(0) += 1;
                }
            }
        }
        features.sort_by(|a, b| {
            let ca = cnt.get(a.as_str()).copied().unwrap_or(0);
            let cb = cnt.get(b.as_str()).copied().unwrap_or(0);
            cb.cmp(&ca)
        });
        features
    }
}
