// @desc see:https://leetcode.com/problems/before-and-after-puzzle/description/

use std::collections::BTreeSet;
use std::collections::HashMap;
use std::collections::HashSet;

impl Solution {
    pub fn before_and_after_puzzles(phrases: Vec<String>) -> Vec<String> {
        let mut res: BTreeSet<String> = BTreeSet::new();
        let mut first: HashMap<String, HashSet<String>> = HashMap::new();
        let mut last: HashMap<String, HashSet<String>> = HashMap::new();
        for p in phrases {
            let n = p.len();
            let fp = if let Some(fp) = p.find(' ') { fp } else { n };
            let lp = if let Some(lp) = p.rfind(' ') {
                lp + 1
            } else {
                0
            };
            let fw = &p[0..fp];
            let lw = &p[lp..n];
            for pp in &*first.entry(lw.to_string()).or_default() {
                res.insert(format!("{}{}", p, pp));
            }
            for pp in &*last.entry(fw.to_string()).or_default() {
                res.insert(format!("{}{}", pp, p));
            }
            first
                .entry(fw.to_string())
                .or_default()
                .insert(p[fp..n].to_string());
            last.entry(lw.to_string())
                .or_default()
                .insert(p[0..lp].to_string());
        }
        res.into_iter().collect()
    }
}
