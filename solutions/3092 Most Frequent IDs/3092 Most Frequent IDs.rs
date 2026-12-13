// @desc see:https://leetcode.com/problems/most-frequent-ids/description/

use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn most_frequent_i_ds(nums: Vec<i32>, freq: Vec<i32>) -> Vec<i64> {
        let n = nums.len();
        let mut cnt: HashMap<i32, i64> = HashMap::with_capacity(n);
        let mut pq: BinaryHeap<(i64, i32)> = BinaryHeap::new();
        let mut ans = vec![0i64; n];

        for (i, (&x, &f)) in nums.iter().zip(freq.iter()).enumerate() {
            let new_cnt = {
                let entry = cnt.entry(x).or_insert(0);
                *entry += f as i64;
                *entry
            };
            pq.push((new_cnt, x));
            while let Some(&(c, id)) = pq.peek() {
                if cnt.get(&id).copied().unwrap_or(0) != c {
                    pq.pop();
                } else {
                    ans[i] = c;
                    break;
                }
            }
        }
        ans
    }
}
