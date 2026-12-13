// @desc see:https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/description/

use std::collections::{BTreeMap, HashMap};

impl Solution {
    pub fn max_frequency(nums: Vec<i32>, k: i32, num_operations: i32) -> i32 {
        let mut cnt: HashMap<i64, i32> = HashMap::new();
        let mut diff: BTreeMap<i64, i32> = BTreeMap::new();
        let k = k as i64;

        for x in nums {
            let x = x as i64;
            *cnt.entry(x).or_insert(0) += 1;
            diff.entry(x).or_insert(0);
            *diff.entry(x - k).or_insert(0) += 1;
            *diff.entry(x + k + 1).or_insert(0) -= 1;
        }

        let mut ans = 0;
        let mut s = 0;
        for (x, d) in diff {
            s += d;
            let c = cnt.get(&x).copied().unwrap_or(0);
            ans = ans.max(s.min(c + num_operations));
        }
        ans
    }
}
