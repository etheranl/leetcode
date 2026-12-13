// @desc see:https://leetcode.com/problems/largest-unique-number/description/

use std::collections::BTreeMap;

impl Solution {
    pub fn largest_unique_number(a: Vec<i32>) -> i32 {
        let mut btm: BTreeMap<i32, i32> = BTreeMap::new();
        for x in a {
            *btm.entry(x).or_default() += 1;
        }
        for (&k, &v) in btm.iter().rev() {
            if v == 1 {
                return k;
            }
        }
        -1
    }
}
